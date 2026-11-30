'use strict';

const ostaKaupasta= document.querySelector("#osta")
const poistuKaupasta = document.querySelector("#poistu")
const kauppias = document.querySelector("#kauppias")
const valikko1 = document.querySelector("#valikko1")
const valikko2 = document.querySelector("#valikko2")
let polttoaine
let takaisin

ostaKaupasta.addEventListener('click', function(){
    valikko1.style.display = "none"
    polttoaine = document.createElement("button")
    polttoaine.textContent = "Osta polttoainetta"
    valikko2.appendChild(polttoaine)
    takaisin = document.createElement("button")
    takaisin.textContent = "En halua ostaa mitään"
    valikko2.appendChild(takaisin)
    takaisin.addEventListener('click', function () {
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