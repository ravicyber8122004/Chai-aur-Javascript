// singleton
// Object.create


// object literals

const mySym = Symbol("key1")

const JsUser = {
    name:"Hitesh",
    "full name":"Ravi Rathor",
    [mySym]:"mykey1",
    age:21,
    location:"Jaipur",
    email:"hitesh@google.com",
    isLoggedIn: false,
    lostLoginDays:["Monday","Saturday"]
}

console.log(JsUser.email)
console.log(JsUser["email"])
// console.log(JsUser."full name") // Not a Valid Syntax
console.log(JsUser["full name"])
console.log(JsUser[mySym])
console.log(typeof(JsUser[mySym]))

JsUser.email = "ravi@chatgpt.com"
// Object.freeze(JsUser)
JsUser.email = "ravi@microsoft.com"

console.log(JsUser)

JsUser.greetings = function(){
    console.log("Hello Js User");
}

JsUser.greetingsTwo = function(){
    console.log(`Hello Js User ${this.name}`);
}

console.log(JsUser.greetingsTwo());