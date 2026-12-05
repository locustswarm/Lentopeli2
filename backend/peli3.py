#Käyttäjän luonti ja etsiminen

import sqlYhteys
import Oliot
DBkursori=sqlYhteys.yhteys.cursor()
#print(dir(Oliot))

def sql_otto(kysely):
    DBkursori.execute(kysely)
    tulos = DBkursori.fetchall()
    if DBkursori.rowcount < 1:
        return None
    return tulos

def etsi_kayttaja(nykyKayttaja):
    tuhotut_kentat=[]
    sql_kysely1=f"SELECT * FROM game WHERE gamertag='{nykyKayttaja}';"
    DBkursori.execute(sql_kysely1)
    tulos1 = DBkursori.fetchall()
    sql_kysely2=f"SELECT airport_ident FROM airport_cleared, game where game_id=game.id and game.gamertag='{nykyKayttaja}';"
    DBkursori.execute(sql_kysely2)
    tulos2 = DBkursori.fetchall()
    print("tulos1")
    print(tulos1)
    print("tulos2")
    print(tulos2)
    if len(tulos1)!=0:
        print(f"löydettiin käyttäjä: {tulos1[0][3]}")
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
        return player
    elif len(tulos1) == 0 and len(tulos2)==0:
        print("no kayttaja")



def luo_kayttaja(nykyKayttaja):
    tuhotut_kentat=[]
    sql_kysely1=f"SELECT gamertag FROM game;"
    DBkursori.execute(sql_kysely1)
    tulos1 = DBkursori.fetchall()
    for nimi in tulos1:
        if nimi[0]==nykyKayttaja or len(nykyKayttaja)==0:
            print(nimi[0])
            return "Käyttäjänimi on jo olemassa tai/ja on tyhjä"
    print(1)
    sql_kysely2=f"INSERT into game (co2_max, current_co2, gamertag, location, moneys, shotgun) VALUES (100, 100, '{nykyKayttaja}', 'EFHF', 0, 0);"
    DBkursori.execute(sql_kysely2)
    sql_kysely3=f"SELECT * FROM game WHERE gamertag='{nykyKayttaja}';"
    DBkursori.execute(sql_kysely3)
    tulos3 = DBkursori.fetchall()

    if len(tulos3)!=0:
        print(f"luotu kayttäjä {nykyKayttaja}")
        for icao in tulos3:
            print(icao[0])
            tuhotut_kentat.append(icao[0])

        player_id=tulos3[0][0]
        player_hp=tulos3[0][2]
        player_name=tulos3[0][3]
        player_location=tulos3[0][4]
        player_moneys=tulos3[0][5]
        player_shotguns=tulos3[0][6]
        player=Oliot.Player(player_name, player_id, player_hp, player_location, tuhotut_kentat, player_moneys, player_shotguns)
        player.tulosta_tiedot()
        return player

#nykyKayttaja="arsenicCatnip"
#print(etsi_kayttaja(nykyKayttaja))




