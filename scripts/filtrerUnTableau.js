let nombres = [1, 2, 3, 4, 5, 6, 12]
function filtrerUnTableau(arr){
    return arr.filter(n => n % 2 === 0)
}
let pairs = filtrerUnTableau(nombres)
console.log(pairs)
