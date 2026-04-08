//  Immediately Invoked Function Expressions(IIFE)

(function chai(){
    console.log(`DB CONNECTED`)
})();    // Semicolor are mandatory on this position


((name)=>{
        console.log(`DB CONNECTED TO ${name}`)
})("Server");