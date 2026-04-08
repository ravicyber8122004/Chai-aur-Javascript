// let a = 10
// const b = 20
// var c = 30  

if(true){
    let a = 10
    const b = 20
    var c = 30   // if we are use "var" datatype in the scopes , that it also work inn the outside of the function
}

// console.log(a)
// console.log(b)
// console.log(c)

function one(){
          const username = "hitesh"
          function two(){
            const website = "youtube"
            console.log(username)
          }
        //   console.log(website) // function variable can't be access from outside the function
          two()
}
one()

if(true){
    const username = "hitesh"
    if(username === "hitesh") {
        const website = " youtube"  
        console.log(username + website)
    } 
    // console.log(website)
}
// console.log(username)



// +++++++++++++++++++++++++++++++++++  inrteresting +++++++++++++++++++++++++++++++++++++++++


function addOne(num){
    return num + 1
}

addOne(5)

const addTwo = function(num){
    return num +2
}

addTwo(5)
