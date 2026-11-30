'use strict';

const ostaKaupasta= document.querySelector("#osta")
const poistuKaupasta = document.querySelector("#poistu")
const kauppias = document.querySelector("#kauppias")
const valikko1 = document.querySelector("#valikko1")
const valikko2 = document.querySelector("#valikko2")
const takaisin = document.querySelector("#takaisin")
valikko2.style.display = "none"

ostaKaupasta.addEventListener('click', function(){
    valikko1.style.display = "none"
    valikko2.style.display = "block"
    kauppias.src = "./Image_dump/shopp_wizzord_placeholder_hold_gasol.png"
    takaisin.addEventListener('mouseover', function () {
        kauppias.src = "./Image_dump/shopp_wizzord_placeholder_light_gasol.png"
    });
    takaisin.addEventListener('mouseout', function () {
        kauppias.src = "./Image_dump/shopp_wizzord_placeholder_hold_gasol.png"
    });
    takaisin.addEventListener('click', function () {
        kauppias.src = "./Image_dump/shopp_wizzord_placeholder.png"
        valikko1.style.display = "block"
        valikko2.style.display = "none"
    });
});

poistuKaupasta.addEventListener('mouseover', function () {
    kauppias.src = "./Image_dump/shopp_wizzord_placeholder_angry.png"
});

poistuKaupasta.addEventListener('mouseout', function () {
    kauppias.src = "./Image_dump/shopp_wizzord_placeholder.png"
});