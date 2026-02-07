 function inverserChaine(chaine) {
    if (typeof chaine ==="string") {
    return chaine.split('').reverse().join('')
}
   
}

let uneChaine = inverserChaine('Amos')

console.log(uneChaine);

