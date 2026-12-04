
from flask import Flask, send_from_directory, request, jsonify
import controller.imgdump as imgdump
import controller.stats as stats
import peli3
import Oliot
import random
pelaajat_lista = dict()
app = Flask(__name__, static_folder="../frontend", static_url_path="")
@app.route("/")
def sivusto():
    return send_from_directory("../frontend", "etusivu.html")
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
            try:
                if pelaajat_lista[request.remote_addr] == "":
                    return jsonify(result="et ole kirjautunut")
                else:
                    return jsonify(result=f"sinä olet kirjautunut sisään nimellä{pelaajat_lista[request.remote_addr].nimi}")
            except Exception:
                return jsonify(result="et ole kirjautunut")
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
            try:
                palautus = ""
                for i in range(random.randint(1,12)):
                        palautus += f"<button type='button' onclick=lähetä_viesti('MENE_{random.randint(1,999)}')>mene - {random.randint(1,999)}</button>"
                return jsonify(result=f"sinä olet paikassa {pelaajat_lista[request.remote_addr].sijainti}.<br>sinun nimi on {pelaajat_lista[request.remote_addr].nimi}." + palautus)
            except Exception:
                return jsonify(result="et ole kirjautunut, mene kirjautumaan.")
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
            return jsonify(result="""<div id="kauppias"><img src='Lentopeli_2_grafiikat/shopp_wizzord_calling.png' alt='die,kid'></div>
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
                return jsonify(result="MENE_vaihda.html")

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
            print(data['lähetysarvo'].split("/")[-1])

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)