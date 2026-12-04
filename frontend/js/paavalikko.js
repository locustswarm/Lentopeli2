'use strict';

const uusPeli=document.querySelector("#uus-peli")
uusPeli.addEventListener('click', function(){
    let luoKayttaja=prompt('Anna nimi käyttäjälle')
    //L_ eli luo
    lähetä_viesti('L_'+luoKayttaja);
});

const jatkaPelia=document.querySelector("#jatka-pelia")
jatkaPelia.addEventListener('click', function(){
    let etsiKayttaja=prompt('anna etsimäsi käyttäjän nimi')
    //E_ eli etsi
    lähetä_viesti('E_'+etsiKayttaja);
});

//const poistuPelista=document.querySelector("#poistu")
//poistuPelista.addEventListener('click', function(){
//});

