'use strict';

const bossdialogi = document.querySelector("#bossi-dialogi p")
const kauppias = document.querySelector("#kauppias")
const kivi = document.querySelector("#kivi")
const sakset = document.querySelector("#sakset")
const paperi = document.querySelector("#paperi")
let bossHp = 5;

function lopputulos(player_action) {
    let boss_action = Math.floor(Math.random() * 3);
    var lopputulos = (boss_action - player_action + 3) % 3
    console.log(`lopputulos ${lopputulos}`)
    if (lopputulos === 0) {
        bossdialogi.textContent = "Molemmat valtisivat saman!"
        kauppias.src = "./Image_dump/shopp_wizzord_placeholder.png"
    }
    else if (lopputulos === 1) {
        bossdialogi.textContent = "Sinä menetit 5 hp:ta!"
        kauppias.src = "./Image_dump/shopp_wizzord_placeholder.png"
        lähetä_viesti('B_')
    }
    else if (lopputulos === 2) {
        bossdialogi.textContent = "Pahis menetti yhden elämän!"
        kauppias.src = "./Image_dump/shopp_wizzord_placeholder_angry.png"
        bossHp -= 1
    }
}

kivi.addEventListener('click', function () {
    lopputulos(0)

});

sakset.addEventListener('click', function () {
    lopputulos(2)
});

paperi.addEventListener('click', function () {
    lopputulos(1)
});