'use strict';

const bossdialogi = document.querySelector("#bossi-dialogi p")
const bossi = document.querySelector("#bossi")
const kivi = document.querySelector("#kivi")
const sakset = document.querySelector("#sakset")
const paperi = document.querySelector("#paperi")
const currentBosshp = document.querySelector("#bosshp")
let bossHp = 5

function lopputulos(player_action) {
    let boss_action = Math.floor(Math.random() * 3);
    var lopputulos = (boss_action - player_action + 3) % 3
    console.log(`lopputulos ${lopputulos}`)
    if (lopputulos === 0) {
        let boss_sprite= Math.floor(Math.random()*5)+1
        bossdialogi.textContent = "Molemmat valtisivat saman!"
        bossi.src = "./Lentopeli_2_grafiikat/Clong_idle.png"
    }
    else if (lopputulos === 1) {
        bossdialogi.textContent = "Sinä menetit 5 hp:ta!"
        bossi.src = "./Lentopeli_2_grafiikat/Clong_idle.png"
        try {
            lähetä_viesti("B_"+ 5)
        } catch (e) {
            console.log(e)
        }
    }
    else if (lopputulos === 2) {
        bossdialogi.textContent = "Pahis menetti yhden elämän!"
        bossHp -= 1
        currentBosshp.textContent = `Hänellä on ${bossHp} elämää`
        bossi.src = "./Lentopeli_2_grafiikat/Clong_hurt_1.png"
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