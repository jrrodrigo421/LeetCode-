// Dado um array de inteiros nums e um inteiro target, retorne 
// os índices de dois números cuja soma seja igual a target.

function sumArray(listNums, target) {
  console.log('hdushushduhs')
  console.log(listNums)
  console.log(target)

  const map = new Map()
  for (let i = 0; i < listNums.length; i++) {
    const complement = target - listNums[i]
    console.log('complement', complement)
    if (map.has(complement)) {
      const test = [map.get(complement, i)]
      console.log('test', test)
      return [map.get(complement), i]
    }
    map.set(listNums[i], i)
    console.log('listNums', listNums)
  }
  return []

}



const finalValue = sumArray([3, 3], 6)
console.log('finalValue', finalValue)