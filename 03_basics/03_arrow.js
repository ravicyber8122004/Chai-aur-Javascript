const user = {
    username: "Ravi",
    price:999,
    welcomeMessage:function(){
        console.log(`${this.username} , welcome to website`)
        // console.log(this)
    }
}

// user.welcomeMessage()
// user.username = "sam"
// user.welcomeMessage()

console.log(this)

// function chai(){
//     let username = "histesh"
//     console.log(this.username) // we can't use this refrrence inside the function it only used in the object
// }
// chai()


// **********************  Arrow Function  ***********************

const chai = () => {
    let username = "hitesh"
    console.log(this.username)   // we can't use this refrrence inside the function it only used in the object
}
chai()


// const addTwo = (num1, num2) => {
//     return num1 + num2
// }

// Implicit return
// const addTwo = (num1, num2) => num1 + num2
const addTwo = (num1, num2) => (num1 + num2)

//  for return an object
const add = (num1 , num2) => ({username:"hitesh"})

console.log(addTwo(3,4))


// const myArray = [2,5,3,7,8]
