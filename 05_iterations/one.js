// For loop

for(let index=0 ; index <= 10 ; index++){
    console.log(index)
    if(index == 5){
        console.log("We are get the 5")
    }
}

// Nested Loop

for(let i = 1 ; i <= 10 ; i++){
    for(let j= 1 ;j <= 10 ; j++){
       console.log(i+ '*' + j + '=' + i*j)
    }
}

let myArray = ["flash", "batman" , "superman"]
console.log(myArray.length)
for(let index = 0 ; index<myArray.length;index++){
    const element = myArray[index]
    console.log(element)
}

for(let index=0 ; index <= 10 ; index++){
    console.log(index)
    if(index == 5){ // exit from loop when we get index == 5
        break;
    }
}

for(let index=0 ; index <= 10 ; index++){
    
    if(index == 5){
        continue;        // skip loop for index == 5
    }
    console.log(index)
}