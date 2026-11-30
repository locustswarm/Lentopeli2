'use strict';

const uusPeli=document.querySelector("#uus-peli")
uusPeli.addEventListener('click', function(){
    let luoKayttaja=prompt('Anna nimi käyttäjälle')
    lähetä_viesti('L_'+luoKayttaja);});

const jatkaPelia=document.querySelector("#jatka-pelia")
jatkaPelia.addEventListener('click', function(){
    let etsiKayttaja=prompt('anna etsimäsi käyttäjän nimi')
    lähetä_viesti('E_'+etsiKayttaja);});

const poistuPelista=document.querySelector("#poistu")
poistuPelista.addEventListener('click', function(){
});

