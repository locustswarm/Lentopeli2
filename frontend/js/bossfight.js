'use strict';

const bossdialogi = document.querySelector("#bossi-dialogi p")
const bossi = document.querySelector("#bossi")
const kivi = document.querySelector("#kivi")
const sakset = document.querySelector("#sakset")
const paperi = document.querySelector("#paperi")
const kivikuva = document.querySelector("#kivi img")
const saksikuva = document.querySelector("#sakset img")
const paperikuva = document.querySelector("#paperi img")
const currentBosshp = document.querySelector("#bosshp")
let bossHp = 5

function lopputulos(player_action) {
    let boss_action = Math.floor(Math.random() * 3);
    var lopputulos = (boss_action - player_action + 3) % 3
    console.log(`lopputulos ${lopputulos}`)
    if (lopputulos === 0) {
        let boss_sprite= Math.floor(Math.random()*5)+1
        bossdialogi.textContent = "Molemmat valtisivat saman!"
        setTimeout(() => {
            bossi.src = "./Lentopeli_2_grafiikat/Clong_idle.png"
        }, 1000);
    }
    else if (lopputulos === 1) {
        bossdialogi.textContent = "Sinä menetit 5 hp:ta!"
        if (boss_action === 0) {
            bossi.src = "./Lentopeli_2_grafiikat/Clong_ATK_rock.png"
        }
        else if (boss_action === 1) {
            bossi.src = "./Lentopeli_2_grafiikat/Clong_ATK_paper.png"
        }
        else {
            bossi.src = "./Lentopeli_2_grafiikat/Clong_ATK_scissors.png"
        }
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

kivi.addEventListener('mouseover', function () {
    kivikuva.src = "./Lentopeli_2_grafiikat/Chose_rock.png"
});

kivi.addEventListener('mouseout', function () {
    kivikuva.src = "./Lentopeli_2_grafiikat/Choice_rock.png"
});

sakset.addEventListener('click', function () {
    lopputulos(2)
});

sakset.addEventListener('mouseover', function () {
    saksikuva.src = "./Lentopeli_2_grafiikat/Chose_scissors.png"
});

sakset.addEventListener('mouseout', function () {
    saksikuva.src = "./Lentopeli_2_grafiikat/Choice_scissors.png"
});

paperi.addEventListener('click', function () {
    lopputulos(1)
});

paperi.addEventListener('mouseover', function () {
    paperikuva.src = "./Lentopeli_2_grafiikat/Chose_paper.png"
});

paperi.addEventListener('mouseout', function () {
    paperikuva.src = "./Lentopeli_2_grafiikat/Choice_paper.png"
});