'use strict';

// Mietin tota, koska mitä jos haluaisit pelaa eri käyttäjällä
// Nii sen pitäis kirjautuu ulos jossain ? nii päätin et jos menet etusivulle
// se kirjautuu siinä ulos
async function tallenna_ja_poistu() {
    await fetch('tallenna', {
        method: 'POST'
    });

    await fetch('kirjaudu_ulos', {
        method: 'POST'
    });
}

tallenna_ja_poistu();