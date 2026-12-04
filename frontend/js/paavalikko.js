'use strict';

const uusPeli=document.querySelector("#uus-peli")
uusPeli.addEventListener('click', function(){
    let luoKayttaja=prompt('Anna nimi käyttäjälle')
    //L_ eli luo
    lähetä_viesti('L_'+luoKayttaja);
    window.location.href = "vaihda.html";
});

const jatkaPelia=document.querySelector("#jatka-pelia")
jatkaPelia.addEventListener('click', function(){
    let etsiKayttaja=prompt('anna etsimäsi käyttäjän nimi')
    //E_ eli etsi
    lähetä_viesti('E_'+etsiKayttaja);
    window.location.href = "vaihda.html";
});

//const poistuPelista=document.querySelector("#poistu")
//poistuPelista.addEventListener('click', function(){
//});

