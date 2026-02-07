function mettreMajusculePremiereLettre(chaine){

    if (typeof chaine === "string") {
        return chaine
                .split(' ')
                .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1))
                .join(' ');
    }
    
}

console.log(mettreMajusculePremiereLettre('Je vais au champ'))
