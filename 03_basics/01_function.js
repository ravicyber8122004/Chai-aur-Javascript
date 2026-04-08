console.log("H")
console.log("I")
console.log("T")
console.log("E")
console.log("S")
console.log("H")


function sayMyName(){
    console.log("H")
    console.log("I")
    console.log("T")
    console.log("E")
    console.log("S")
    console.log("H")
}

sayMyName()


// function addTwoNumbers(number1 , number2){
//     console.log(number1+number2)
// }

function addTwoNumbers(number1 , number2){
    // let results = number1+number2
    // return results

    return number1 + number2
}

const results = addTwoNumbers(3,null)

// console.log(results)

function loginUserMessage(username = "sam"){ // default value
    if(!username){
        console.log("Please enter a username")
        return
    }
    return `${username} just logged in`
}

console.log(loginUserMessage())


// function calculateCartPrice(...num1){
//     return num1
// }

function calculateCartPrice(val1 , val2 , ...num1){
    return num1
}

console.log(calculateCartPrice(200, 400, 500))


const user = {
    username: "hitesh",
    price : 199
}

function handleObject(anyObject){
    console.log(`Username is ${anyObject.username} and price is ${anyObject.price} `);
}

handleObject(user)

handleObject({
    username:"Ravi",
    price:399
})

const myNewArray = [200,400,100,600]

function returnSecondValue(getArray){
    return getArray[1]
}

console.log(returnSecondValue(myNewArray))
console.log(returnSecondValue([200,400,500,1000]))