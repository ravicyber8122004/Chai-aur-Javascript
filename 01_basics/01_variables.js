const accountId = 1002;
let accountEmail = "ravi@example.com";
var accountPassword = "12233";
accountCity = "Dehli";
let accountState;

// accountId = 10002; // const variable cant't be changed 

console.log(accountId);

accountEmail = "ravi.updated@example.com";
console.log(accountEmail);

accountPassword = "1123345";
console.log(accountPassword);

accountCity = "Mumbai";
console.log(accountCity);

//  Print all the structure in tabular format
console.table([accountId, accountEmail, accountPassword, accountCity , accountState])

/*
Prefer not to use var , because of issues in block scope and functional scope.
*/

