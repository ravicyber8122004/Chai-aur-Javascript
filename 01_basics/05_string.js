const name = "hitesh"
const repoCount = 50

// console.log(name + repoCount + "Value");

console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String('Ravi Rathor')

console.log(gameName[0]);

console.log(gameName.__proto__);
console.log(gameName.length);

console.log(gameName.toUpperCase());

console.log(gameName.charAt(0));

console.log(gameName.indexOf('a'))

const newString = gameName.substring(0,2)
console.log(newString)

const anotherString = gameName.slice(-2,4)
console.log(anotherString)

const newStringOne = "   histesh    "
console.log(newStringOne)
console.log(newStringOne.trim())

const url = "https://hitesh.com/hitesh%20choudhary"

console.log(url.replace('%20','-'))

console.log(url.includes('hitesh'))

console.log(gameName.split(' '));