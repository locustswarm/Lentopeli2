#Käyttäjän luonti ja etsiminen

import sqlYhteys
import Oliot
import requests
from flask import Flask, send_from_directory, request, jsonify
DBkursori=sqlYhteys.yhteys.cursor()
#print(dir(Oliot))



def etsi_kayttaja(nykyKayttaja):
    tuhotut_kentat=[]
    sql_kysely1=f"SELECT * FROM game WHERE gamertag='{nykyKayttaja}';"
    DBkursori.execute(sql_kysely1)
    tulos1 = DBkursori.fetchall()
    sql_kysely2=f"SELECT airport_ident FROM airport_cleared, game where game_id=game.id and game.gamertag='{nykyKayttaja}';"
    DBkursori.execute(sql_kysely2)
    tulos2 = DBkursori.fetchall()

    if len(tulos1)!=0 and len(tulos2)!=0:
        #print(f"löydettiin käyttäjä: {tulos1[0][3]}")
        for icao in tulos2:
            print(icao[0])
            tuhotut_kentat.append(icao[0])

        player_id=tulos1[0][0]
        player_hp=tulos1[0][2]
        player_name=tulos1[0][3]
        player_location=tulos1[0][4]
        player_moneys=tulos1[0][5]
        player_shotguns=tulos1[0][6]
        player=Oliot.Player(player_name, player_id, player_hp, player_location, tuhotut_kentat, player_moneys, player_shotguns)
        player.tulosta_tiedot()






app = Flask(__name__)
@app.route("/")
def sivusto():
    return send_from_directory("../frontend", "paavalikko.html")



kaytaja_haku=requests.get("https://api.chucknorris.io/jokes/random")
nykyKayttaja = kaytaja_haku.json()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)





