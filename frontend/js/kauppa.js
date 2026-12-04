'use strict';

const ostaKaupasta= document.querySelector("#osta")
const poistuKaupasta = document.querySelector("#poistu")
const kauppias = document.querySelector("img")
const valikko1 = document.querySelector("#valikko1")
const valikko2 = document.querySelector("#valikko2")
const ostaPolttoainetta = document.querySelector("#polttoaine")
const takaisin = document.querySelector("#takaisin")
const ostoAudio = new Audio('./audio/kiitos.mp3')
const kauppiasDialogi = document.querySelector("#kauppias p")

valikko2.style.display = "none"
setTimeout(() => {
    kauppiasDialogi.textContent = "";
}, 2000);

ostaKaupasta.addEventListener('click', function(){
    valikko1.style.display = "none"
    valikko2.style.display = "flex"
    kauppias.src = "./Lentopeli_2_grafiikat/shopp_wizzord_hold_gasol.png"
    kauppiasDialogi.textContent = "Polttoaineen hinta on 5 euroa"
    setTimeout(() => {
        kauppiasDialogi.textContent = ""
    }, 2000);
    takaisin.addEventListener('mouseover', function () {
        kauppias.src = "./Lentopeli_2_grafiikat/shopp_wizzord_light_gasol.png"
    });
    takaisin.addEventListener('mouseout', function () {
        kauppias.src = "./Lentopeli_2_grafiikat/shopp_wizzord_hold_gasol.png"
    });
    takaisin.addEventListener('click', function () {
        kauppias.src = "./Lentopeli_2_grafiikat/shopp_wizzord.png"
        valikko1.style.display = "flex"
        valikko2.style.display = "none"
    });
});

poistuKaupasta.addEventListener('mouseover', function () {
    kauppias.src = "./Lentopeli_2_grafiikat/shopp_wizzord_angry.png"
});

poistuKaupasta.addEventListener('mouseout', function () {
    kauppias.src = "./Lentopeli_2_grafiikat/shopp_wizzord.png"
});

poistuKaupasta.addEventListener('click', function () {
    window.location.href = "etusivu.html";
});

ostaPolttoainetta.addEventListener('click', async function () {
    try {
        lähetä_viesti('G_'+ 5)
    } catch (e) {
        console.log(e)
    }
    kauppiasDialogi.textContent = "Kiitos ostoksesta!"
    setTimeout(() => {
        kauppiasDialogi.textContent = ""
    }, 2000);
    ostoAudio.play()
});