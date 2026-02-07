function trouverMax(tableau) {
  let max = tableau[0];

  for (let i = 1; i < tableau.length; i++) {
    if (tableau[i] > max) {
      max = tableau[i];
    }
  }

  return max;
}


function trouverMin(tableau) {
  let min = tableau[0];

  for (let i = 1; i < tableau.length; i++) {
    if (tableau[i] < min) {
      min = tableau[i];
    }
  }

  return min;
}

let nombres = [12, 5, 27, 3, 18];

console.log(trouverMax(nombres)); // 27
console.log(trouverMin(nombres)); // 3