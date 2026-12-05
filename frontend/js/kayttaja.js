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

async function ongelma() {
    alert("Käyttäjää ei löytynyt. Palaat takaisin etusivulle.");
    await fetch('/kirjaudu_ulos', {
        method: 'POST'
    });
    
    window.location.href = 'etusivu.html';
}

tarkista_kayttaja();