'use strict';

async function tarkista_kayttaja() {
    try {
        let vastaus = await fetch('/testi');
        let tieto = await vastaus.json();
        if (!tieto.result) {
            ongelma();
        }
    }
    catch {
        ongelma();
    }
}

function ongelma() {
    alert("Käyttäjää ei löytynyt. Palaat takaisin etusivulle.");
    window.location.href = 'etusivu.html';
}

tarkista_kayttaja();