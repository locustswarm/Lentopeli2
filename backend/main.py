
from flask import Flask, send_from_directory, request, jsonify
import controller.imgdump as imgdump
import controller.stats as stats
import peli3
import Oliot
import random
import math
from geopy import distance

pelaajat_lista = dict()

app = Flask(__name__, static_folder="../frontend", static_url_path="")
@app.route("/")
def sivusto():
    return send_from_directory("../frontend", "etusivu.html")

@app.route('/kirjaudu_ulos', methods=['POST'])
def kirjaudu_ulos():
    # kunha se ees yrittää nii riittää, jos ei toimi nii ei oo välii koska se ei oo siel.
    try:
        pelaajat_lista.pop(request.remote_addr)
    except:
        pass

    return jsonify(success=True)

@app.route('/voitto_tarkistus')
def tarkista_voitto():
    pelaaja_id = pelaajat_lista[request.remote_addr].gameID
    voitto = peli3.sql_otto(f"select count(*) from airport_cleared where game_ID='{pelaaja_id}' and large=1")[0][0] >= 2
    return jsonify(result=voitto)

# pelaajaa
@app.route('/tallenna', methods=['POST'])
def tallenna():
    try:
        pelaaja = pelaajat_lista[request.remote_addr]
        pelaaja.update_stats()
        return jsonify(success=True)
    except:
        return jsonify(success=False)

@app.route('/kartta')
def kartta():
    return send_from_directory('../frontend/Lentopeli_2_grafiikat', 'world.svg')

@app.route('/testi')
def testi():
    try:
        return jsonify(result=True) if pelaajat_lista[request.remote_addr] and request.remote_addr in pelaajat_lista else jsonify(result=False)
    except:
        return jsonify(result=False)

@app.route('/tuhoa_lentoasema', methods=['POST'])
def tuhoa():
    pelaaja = pelaajat_lista[request.remote_addr]
    pelaaja.tuhoa_lentoasema(pelaaja.sijainti)
    return jsonify(success=True)

# Tää auttaa asemien haun nopeudessa
# En tehnyt ite... tässä linkki mistä sain se
# https://stackoverflow.com/questions/1648917/given-a-latitude-and-longitude-and-distance-i-want-to-find-a-bounding-box
def get_bounding_box(latitude_in_degrees, longitude_in_degrees, half_side_in_km):
    lat = math.radians(latitude_in_degrees)
    lon = math.radians(longitude_in_degrees)

    radius = 6371
    # Radius of the parallel at given latitude
    parallel_radius = radius*math.cos(lat)

    lat_min = lat - half_side_in_km/radius
    lat_max = lat + half_side_in_km/radius
    lon_min = lon - half_side_in_km/parallel_radius
    lon_max = lon + half_side_in_km/parallel_radius
    rad2deg = math.degrees

    return (rad2deg(lat_min), rad2deg(lon_min), rad2deg(lat_max), rad2deg(lon_max))

@app.route('/asemat')
def hae_asemat():
    pelaaja: Oliot.Player = pelaajat_lista[request.remote_addr]
    sijainti = peli3.sql_otto(f"select latitude_deg, longitude_deg from airport where ident='{pelaaja.sijainti}'")[0]

    sallitut_asemat = {}
    min_lat, min_lon, max_lat, max_lon = get_bounding_box(sijainti[0], sijainti[1], pelaaja.hp)
    lentoasemat = peli3.sql_otto(f"select iso_country, ident, latitude_deg, longitude_deg from airport where latitude_deg between {min_lat} and {max_lat} and longitude_deg between {min_lon} and {max_lon}")
    for asema in lentoasemat:
        if asema[1] == pelaaja.sijainti or asema[1] in pelaaja.kenttia_tuhottu:
            continue
        ero = distance.distance(sijainti, (asema[2], asema[3])).km
        if ero <= pelaaja.hp:

            if asema[0] not in sallitut_asemat:
                sallitut_asemat[asema[0]] = []

            sallitut_asemat[asema[0]].append(asema[1])

    return jsonify(result=sallitut_asemat)

@app.route('/asematieto')
def asematieto():
    sijainti = pelaajat_lista[request.remote_addr].sijainti
    tavoite_sijainti = request.args.get('sijainti')
    pelaaja_asema = peli3.sql_otto(f"select latitude_deg, longitude_deg from airport where ident='{sijainti}'")[0]
    tavoite_asema = peli3.sql_otto(f"select name, latitude_deg, longitude_deg, type from airport where ident='{tavoite_sijainti}'")[0]
    ero = round(distance.distance(pelaaja_asema, (tavoite_asema[1], tavoite_asema[2])).km)

    tulos = {
        'nimi': tavoite_asema[0],
        'hinta': ero,
        'ident': tavoite_sijainti,
        'onko_iso': tavoite_asema[3] == 'large_airport'
    }
    return jsonify(result=tulos)

@app.route('/asemanvaihto', methods=['POST'])
def asemanvaihto():
    pelaaja = pelaajat_lista[request.remote_addr]
    pelaaja: Oliot.Player
    uusi_sijainti = request.args.get('sijainti')
    hinta = request.args.get('hinta')

    pelaaja.vaihda_sijaintia(uusi_sijainti)
    pelaaja.meneta_hp(int(hinta))

    return jsonify(success=True)

@app.route('/pelaajatieto')
def pelaajatieto():
    pelaaja = pelaajat_lista[request.remote_addr]
    pelaaja: Oliot.Player
    onko_iso = peli3.sql_otto(f"select type from airport where ident='{pelaaja.sijainti}'")[0][0] == 'large_airport'

    tulos = {
        'nimi': pelaaja.nimi,
        'hp': pelaaja.hp,
        'sijainti': pelaaja.sijainti,
        'kentat': pelaaja.kenttia_tuhottu,
        'onko_iso': onko_iso
    }

    return jsonify(result=tulos);

@app.route('/rahanvaihto', methods=['POST'])
def rahanvaihto():
    pelaaja = pelaajat_lista[request.remote_addr]
    pelaaja.saa_rahaa(int(request.args.get('raha')))
    return jsonify(success=True)

@app.route('/viestikanava', methods=['POST'])
def viestimies():
    global löydetty_pelaaja
    global luotu_pelaaja
    global pelaajat_lista
    data = request.get_json()
    match data['lähetysarvo'].split("/")[-1]:
        case "etusivu.html":
            return jsonify(result="<img src= Image_dump/hylics_wayne.gif alt='wayne'>")
        case "imgdump.html":
            return jsonify(result=f"{imgdump.imglista()}")
        case "paavalikko.html":
            return jsonify(result='')
        case "bossfight.html":
            try:
                if pelaajat_lista[request.remote_addr] == "":
                    return jsonify(result="et ole kirjautunut")
                else:
                    currentUser = pelaajat_lista[request.remote_addr]
                    return jsonify(result=f"{stats.printstats([currentUser.nimi, currentUser.hp])}")
            except Exception:
                return jsonify(result="et ole kirjautunut")
        case "vaihda.html":
            return jsonify(result='')
        case "tarkistus":
            try:
                if pelaajat_lista[request.remote_addr] == "":
                    return jsonify(result="en tiedä kuka olet")
                else:
                    return jsonify(result=f"sinä olet{pelaajat_lista[request.remote_addr].nimi}")
            except:
                return jsonify(result="en tiedä kuka olet")
        case "velka.html":
            pass
        case "velka":
            currentUser = pelaajat_lista[request.remote_addr]
            currentUser.velkaannu()
            return jsonify(result="""<div id="kauppias"><img src='../Lentopeli_2_grafiikat/shopp_wizzord_calling.png' alt='die,kid'></div>
                                     <audio autoplay hidden src="audio/viikate.mp3" type="audio/mpeg" onended="loppu()"></audio>""")
        case "kokeile_vaihtoa":
            return jsonify(result="MENE_vaihda.html")
        case _:
            if data['lähetysarvo'].split("/")[-1][:2] == "L_":
                print("There was an attempt at creating")
                luotu_pelaaja = peli3.luo_kayttaja(data['lähetysarvo'].split("/")[-1][2:])
                print(luotu_pelaaja)
                pelaajat_lista[request.remote_addr] = luotu_pelaaja
                print(pelaajat_lista)
                return jsonify(result='MENE_' + 'vaihda.html' if luotu_pelaaja else 'paavalikko.html')

            if data['lähetysarvo'].split("/")[-1][:2] == "E_":
                print("There was an attempt at finding")
                print(data['lähetysarvo'].split("/")[-1][2:])
                löydetty_pelaaja = peli3.etsi_kayttaja(data['lähetysarvo'].split("/")[-1][2:])
                pelaajat_lista[request.remote_addr] = löydetty_pelaaja
                print(pelaajat_lista)
                return jsonify(result="MENE_vaihda.html")

            if data['lähetysarvo'].split("/")[-1][:2] == "G_":
                currentUser = pelaajat_lista[request.remote_addr]
                currentUser.saa_hp(int(data['lähetysarvo'].split("/")[-1][2:]))
                currentUser.saa_rahaa(-10)
                if currentUser.rahat <= 0:
                    return jsonify(result="MENE_velka.html")
                else:
                    return jsonify(result=f"sinulla nyt {currentUser.hp}, raha jäljellä {currentUser.rahat}")

            if data['lähetysarvo'].split("/")[-1][:2] == "B_":
                currentUser = pelaajat_lista[request.remote_addr]
                currentUser.meneta_hp(int(data['lähetysarvo'].split("/")[-1][2:]))
                if currentUser.hp <= 0:
                    currentUser.kuole()
                    return jsonify(result="MENE_kuole.html")
                return jsonify(result=f"{stats.printstats([currentUser.nimi, currentUser.hp])}")

            if data['lähetysarvo'].split("/")[-1][:5] == "MENE_":
                print(f"yritettiiin mennä mestaan{data['lähetysarvo'].split("/")[-1]}")
                return jsonify(result=f"yritettiiin mennä mestaan{data['lähetysarvo'].split("/")[-1]}")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)