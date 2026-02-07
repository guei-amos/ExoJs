function calculerFactorielleNombre(nombre) {
  let resultat = 1

  for (let i = 1; i <= nombre; i++) {
    resultat *= i
  }

  return resultat
}


let factorielle = calculerFactorielleNombre(7)
console.log(factorielle)

