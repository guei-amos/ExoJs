function calculerSommeTableau(arr) {
  let somme = 0;

  for (let i = 0; i < arr.length; i++) {
    somme += arr[i];
  }

  return somme;
}
let nombres = [2, 4, 6, 8];

console.log(calculerSommeTableau(nombres)); // 20
