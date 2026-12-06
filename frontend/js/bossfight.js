'use strict';

const bossdialogi = document.querySelector("#bossi-dialogi p")
const bossi = document.querySelector("#bossi")
const kivi = document.querySelector("#kivi")
const sakset = document.querySelector("#sakset")
const paperi = document.querySelector("#paperi")
const kivikuva = document.querySelector("#kivi img")
const saksikuva = document.querySelector("#sakset img")
const paperikuva = document.querySelector("#paperi img")
const napit = [kivi, sakset, paperi]
const currentBosshp = document.querySelector("#bosshp")
let bossHp = 5

bossdialogi.textContent='tämä on boss'
function lopputulos(player_action) {
    let boss_action = Math.floor(Math.random() * 3);
    var lopputulos = (boss_action - player_action + 3) % 3
    console.log(`lopputulos ${lopputulos}`)

    if (lopputulos === 0) {
        bossdialogi.textContent = "Molemmat valtisivat saman!"
        const boss_sprites=["./Lentopeli_2_grafiikat/Clong_idle.png", "./Lentopeli_2_grafiikat/Clong_hold_5.png", "./Lentopeli_2_grafiikat/Clong_idle.png"]
        bossi.src =boss_sprites[Math.floor(Math.random()*3)]
    }
    else if (lopputulos === 1) {
        bossdialogi.textContent = "Sinä menetit 5 hp:ta!"
        if (boss_action === 0) {
            bossi.src = "./Lentopeli_2_grafiikat/Clong_ATK_rock.png"
            setTimeout(() => {
            bossi.src="./Lentopeli_2_grafiikat/Clong_idle.png"}, 1500);
        }

        else if (boss_action === 1) {
            bossi.src = "./Lentopeli_2_grafiikat/Clong_ATK_paper.png"
            setTimeout(() => {
            bossi.src="./Lentopeli_2_grafiikat/Clong_idle.png"
            }, 1500);}

        else {
            bossi.src = "./Lentopeli_2_grafiikat/Clong_ATK_scissors.png"
            setTimeout(() => {
            bossi.src="./Lentopeli_2_grafiikat/Clong_idle.png"
            }, 1500);}

        try {
            lähetä_viesti("B_"+ 5)
        } catch (e) {
            console.log(e)
        }
    }
    else if (lopputulos === 2) {
        const boss_hurt=["./Lentopeli_2_grafiikat/Clong_hurt_1.png", "./Lentopeli_2_grafiikat/Clong_hurt_2.png", "./Lentopeli_2_grafiikat/Clong_hurt_3.png",
            "./Lentopeli_2_grafiikat/Clong_hurt_4.png"]
        bossdialogi.textContent = "Pahis menetti yhden elämän!"
        bossHp -= 1
        currentBosshp.textContent = `Hänellä on ${bossHp} elämää`
        bossi.src = boss_hurt[Math.floor(Math.random()*4)]

         setTimeout(() => {
            bossi.src="./Lentopeli_2_grafiikat/Clong_idle.png"
            }, 1500);
    }

    if (bossHp <= 0) {
        let raha = Math.floor(Math.random() * 50) + 100;
        fetch(`rahanvaihto?raha=${raha}`, {
            method: 'POST'
        });
        bossdialogi.innerHTML = `Tämä lentoasema on nyt vapaa pahuuden voimilta!<br>Ansaitset tästä ${raha} kruunua!`;

        // muuten ne kaikki menis päälle 1500ms pääst
        let odotusaika = 1500;
        let aika = odotusaika;
        napit.forEach(nappi => nappi.style.pointerEvents = 'none');
        // niit on 6?
        for (let i = 1; i <= 6; i++) {
            setTimeout(() => {
            bossi.src=`./Lentopeli_2_grafiikat/Clong_death_${i}.png`
            }, aika);
            
            aika += odotusaika;
        }
        
        setTimeout(async () => {
            await fetch('tuhoa_lentoasema', {
                method: 'POST'
            });
            window.location.href = 'vaihda.html';
        }, aika);
    }
}

kivi.addEventListener('click', function () {
    lopputulos(0);
});

kivi.addEventListener('mouseover', function () {
    kivikuva.src = "./Lentopeli_2_grafiikat/Chose_rock.png"
});

kivi.addEventListener('mouseout', function () {
    kivikuva.src = "./Lentopeli_2_grafiikat/Choice_rock.png"
});

sakset.addEventListener('click', function () {
    lopputulos(2);
});

sakset.addEventListener('mouseover', function () {
    saksikuva.src = "./Lentopeli_2_grafiikat/Chose_scissors.png"
});

sakset.addEventListener('mouseout', function () {
    saksikuva.src = "./Lentopeli_2_grafiikat/Choice_scissors.png"
});

paperi.addEventListener('click', function () {
    lopputulos(1);
});

paperi.addEventListener('mouseover', function () {
    paperikuva.src = "./Lentopeli_2_grafiikat/Chose_paper.png"
});

paperi.addEventListener('mouseout', function () {
    paperikuva.src = "./Lentopeli_2_grafiikat/Choice_paper.png"
});