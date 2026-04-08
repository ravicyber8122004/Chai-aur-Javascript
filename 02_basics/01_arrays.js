// arrrays

const myArray = [1,2,3,4,5]
const myHeroes = ["Shaktiman" , "Naagraj"]
const myArr = new Array(1,2,3,4,5) 

console.log(myArray[0])

// Array methods

myArray.push(6)
myArray.push(7)

myArray.pop()

myArray.unshift(9)
myArray.shift()

const newArr = myArray.join()

console.log(myArray.includes(9))
console.log(myArray.indexOf(4))

console.log(myArray);
console.log(typeof newArr)

// slice , splice

console.log("A " , myArray);

const myn1 = myArr.slice(1,3)

console.log(myn1)

console.log("B ",myArray)

const myn2 = myArr.splice(1,3)
console.log("C ", myArr);
console.log(myn2)
