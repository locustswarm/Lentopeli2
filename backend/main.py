
from flask import Flask, send_from_directory, request, jsonify
import controller.imgdump as imgdump
import peli3
import Oliot
app = Flask(__name__, static_folder="../frontend", static_url_path="")
@app.route("/")
def sivusto():
    return send_from_directory("../frontend", "etusivu.html")
@app.route('/viestikanava', methods=['POST'])
def viestimies():
    data = request.get_json()
    match data['lähetysarvo'].split("/")[-1]:
        case "etusivu.html":
            return jsonify(result="<img src= Image_dump/hylics_wayne.gif alt='wayne'>")
        case "imgdump.html":
            return jsonify(result=f"{imgdump.imglista()}")
        case "paavalikko.html":
            return jsonify(result=data['lähetysarvo'].split("/")[-1])
        case "vaihda.html":
            return jsonify(result="")
        case _:
            if data['lähetysarvo'].split("/")[-1][:2] == "L_":
                print("There was an attempt at creating")
                #peli.luo_kayttaja

            if data['lähetysarvo'].split("/")[-1][:2] == "E_":
                print("There was an attempt at finding")
                print(data['lähetysarvo'].split("/")[-1][2:])
                löydetty_pelaaja = peli3.etsi_kayttaja(data['lähetysarvo'].split("/")[-1][2:])
                print(löydetty_pelaaja)
                return jsonify(result=löydetty_pelaaja.nimi)

            print(data['lähetysarvo'].split("/")[-1])
            return jsonify(result="found you!")

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=True)