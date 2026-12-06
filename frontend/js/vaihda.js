'use strict';

let valittu_maa = '';
async function hae_kartta(lentoasema) {
    let vastaus = await fetch('/kartta');
    let svg = await vastaus.text();
    
    document.getElementById('kartta').innerHTML = svg;
    let maat = new Set(Object.keys(lentoasema))

    document.querySelectorAll('#kartta path').forEach(maa => {
        if (maat.has(maa.id)) {
            maa.style.fill = '#099721';
            maa.style.cursor = 'pointer';

            maa.addEventListener('click', () => {
                valittu_maa = maa.id;

                // https://stackoverflow.com/questions/62028827/how-to-get-country-name-from-country-code-in-javascript
                let maa_alueet = new Intl.DisplayNames(['fi'], {type: 'region'});
                document.getElementById('maa').textContent = `Valittu maa: ${maa_alueet.of(maa.id)}`;

                document.querySelectorAll('#kartta path').forEach(m2 => {
                    if (maat.has(m2.id)) {
                        m2.style.fill = m2.id === valittu_maa ? '#065713' : '#099721';
                    }
                });

                let asemanapit = document.querySelector('#lentoasemat');
                let asema = lentoasema[maa.id];
                asemanapit.innerHTML = '';
            
                asema.forEach(ident => {
                   let nappi = document.createElement('button');
                   nappi.textContent = `${ident}`;
                   
                   nappi.onclick = () => { paivita_tiedot(ident) };
                   asemanapit.appendChild(nappi);
                });

            });
        }
        else {
            maa.style.fill = '#3130309d';
        }
    })
}

async function hae_lentoasemat() {
    let vastaus = await fetch('asemat');
    let a = await vastaus.json();
    return a.result;
}

async function aloitus() {
    let vastaus = await fetch('voitto_tarkistus');
    let tieto = await vastaus.json();
    if (tieto.result) {
        window.location.href = 'voita.html';
        return;
    }

    await paivita_pelaajan_tiedot();
    let lentoasemat = await hae_lentoasemat();
    await hae_kartta(lentoasemat);
}

async function paivita_pelaajan_tiedot() {
    let vastaus = await fetch(`pelaajatieto`);
    let tieto = await vastaus.json();
    
    let pelaajatieto = document.getElementById('pelaajatieto');
    pelaajatieto.innerHTML =   `
                                Nimi: ${tieto.result.nimi}<br>
                                Polttoaine: ${tieto.result.hp}<br>
                                Sijainti: ${tieto.result.sijainti}<br>
                                Kenttiä tuhottu: ${tieto.result.kentat.length}`;
    
    let onko_paihitetty = tieto.result.kentat.some(kentta => kentta[0] === tieto.result.sijainti)
    if (tieto.result.onko_iso && !onko_paihitetty) {
        window.location.href = 'bossfight.html';
    }
}

async function paivita_tiedot(ident) {
    let asematieto = document.getElementById('asematieto');
    asematieto.innerHTML = '';

    let vastaus = await fetch(`asematieto?sijainti=${ident}`);
    let tieto = await vastaus.json();
    asematieto.innerHTML = `Nimi: ${tieto.result.nimi}<br>Hinta: ${tieto.result.hinta} polttoainetta`;

    let peruutus = document.createElement('button');
    peruutus.textContent = 'Peruuta'
    peruutus.onclick = () => { asematieto.innerHTML = '' };

    let vaihto = document.createElement('button');
    vaihto.textContent = 'Vaihda sijainti';
    vaihto.onclick = async () => {
        await fetch(`asemanvaihto?sijainti=${ident}&hinta=${tieto.result.hinta}`, {
            method: 'POST'
        });
        asematieto.innerHTML = '';
        document.getElementById('lentoasemat').innerHTML = '';

        if (!tieto.result.onko_iso) {
            let raha = Math.floor(Math.random() * 80) + 20;
            await fetch(`rahanvaihto?raha=${raha}`, {
                method: 'POST'
            });

            document.getElementById('extrateksti').innerHTML = `<br>Massiivista!!!! Sait ${raha} Kruunua :D!!`;
            await fetch('tuhoa_lentoasema', {
                method: 'POST'
            });
        }

        await aloitus();
    }

    asematieto.appendChild(vaihto);
    asematieto.appendChild(peruutus);
}

aloitus();