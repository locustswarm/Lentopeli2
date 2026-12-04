'use strict';

const ostaKaupasta= document.querySelector("#osta")
const poistuKaupasta = document.querySelector("#poistu")
const kauppias = document.querySelector("img")
const valikko1 = document.querySelector("#valikko1")
const valikko2 = document.querySelector("#valikko2")
const ostaPolttoainetta = document.querySelector("#polttoaine")
const takaisin = document.querySelector("#takaisin")
const kauppiasDialogi = document.querySelector("#kauppias p")
const ostoAudio = new Audio('./audio/kiitos.mp3')

valikko2.style.display = "none"

kauppiasDialogi.textContent = "Tevetuloa kauppaani"
setTimeout(() => {
    kauppiasDialogi.textContent = ""
}, 2000);

ostaKaupasta.addEventListener('click', function(){
    valikko1.style.display = "none"
    valikko2.style.display = "flex"
    kauppiasDialogi.textContent = "Polttoaineen hinta on 10 euroa"
    kauppias.src = "./Image_dump/shopp_wizzord_placeholder_hold_gasol.png"
    takaisin.addEventListener('mouseover', function () {
        kauppias.src = "./Image_dump/shopp_wizzord_placeholder_light_gasol.png"
    });
    takaisin.addEventListener('mouseout', function () {
        kauppias.src = "./Image_dump/shopp_wizzord_placeholder_hold_gasol.png"
    });
    takaisin.addEventListener('click', function () {
        kauppias.src = "./Image_dump/shopp_wizzord_placeholder.png"
        kauppiasDialogi.textContent = ""
        valikko1.style.display = "flex"
        valikko2.style.display = "none"
    });
});

poistuKaupasta.addEventListener('mouseover', function () {
    kauppias.src = "./Image_dump/shopp_wizzord_placeholder_angry.png"
});

poistuKaupasta.addEventListener('mouseout', function () {
    kauppias.src = "./Image_dump/shopp_wizzord_placeholder.png"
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
    kauppiasDialogi.textContent = "kiitos ostoksesta"
    ostoAudio.play()
    setTimeout(() => {
        kauppiasDialogi.textContent = "Polttoaineen hinta on 10 euroa"
    }, 2000);
});