//animation simple de texte
const texteAnime= document.querySelector("#Dada")
const today= document.querySelector("h1")
/* s'il y'a un texte dans la balise selectionné */
if(texteAnime){
    const texteComplet = texteAnime.textContent;
    texteAnime.textContent = "";
    let positionTexte=0;
    function ecrireTexte(){
        if(positionTexte<texteComplet.length){
            texteAnime.textContent += texteComplet.charAt(positionTexte);
            positionTexte++;
            setTimeout(ecrireTexte, 60);
        }
    }
    ecrireTexte();
}
//agisons maintenant sur les h
if(today){
    const texteComplet = today.textContent;
    today.textContent = "";
    let positionTexte=0;
    function ecrireTexte(){
        if(positionTexte<texteComplet.length){
            today.textContent += texteComplet.charAt(positionTexte);
            positionTexte++;
            setTimeout(ecrireTexte, 60);
        }
    }
    ecrireTexte();
}

