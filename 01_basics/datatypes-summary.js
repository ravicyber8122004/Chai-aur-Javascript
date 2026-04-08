//  Primitives 

// 7 types String, Number , Boolean , null , undefined , Symbol , BigInt

const score = 100
const scoreValue = 100.3
const isLoggedIn = false
const outsideTemp = null
let userEmail;
const id = Symbol('123')
const anotherId = Symbol('123')

console.log(id === anotherId)

const bigNumber = 23456789456945n


// Refrence (Non primitive)

// Array , Objects , Functions

const heros = ["shaktiman", "nagraj" , "doga"];
let myObj = {
    name: "Ravi",
    age: 22
}

const myFunction =  function(){
console.log("I am Function");
}

console.log(typeof bigNumber)






// ***************************** Memory *****************************

// Stack(Primitive), Heap(Non-Primitive)

let myYoutubeName = "@cybertech"

let anotherName = myYoutubeName
anotherName = "@ravicyber"

console.log(myYoutubeName)
console.log(anotherName)

let userOne = {
    email : "user@google.com",
    upi : "user@ybl"
}

let userTwo = userOne
    userTwo.email = "ertyu@gmail.com"

console.log(userOne.email)
console.log(userTwo.email)
