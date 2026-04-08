// if

const isUserloggedIn = true

if(isUserloggedIn){

}

if(3 != 2){

}

// < , >  , <= , >= , == , === , != 

// if-else

    const score = 200

    if(score > 200){
       console.log("Powerful ")
    } 
    else{
       console.log("Less power")
    }


    // Which all the variables which we are define inside the scope that we are only use inside the scope  Expect var

    const balance =1000

    if(balance > 500) console.log("test"), console.log("test2");

    if(balance < 500){
        console.log("less then 500")
    }
    else if (balance < 750){
        console.log("less that 750")
    }
    else{
        console.log("less than 1200")
    }


    const userLoggedIn = true
    const debitCard = true
    const loggedInFromGoogle = false
    const loggedInFromEmail = true

    if(userLoggedIn && debitCard){
        console.log("Allow to buy course")
    }

    if(loggedInFromEmail || loggedInFromGoogle){
        console.log("User logged in")
    }