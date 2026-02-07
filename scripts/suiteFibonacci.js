function suiteFibonacci(n) {
  let suite = [];

  if (n <= 0) return suite;
  if (n >= 1) suite.push(0);
  if (n >= 2) suite.push(1);

  for (let i = 2; i < n; i++) {
    suite.push(suite[i - 1] + suite[i - 2]);
  }

  return suite;
}
console.log(suiteFibonacci(6))