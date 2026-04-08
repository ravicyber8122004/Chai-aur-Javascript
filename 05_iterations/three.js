// for of

// ["","",""]
// [{},{},{}]

const arr = [1,2,3,4,5]

for(const num of arr){
      console.log(num)
}

const greetings = "Good, Morning!"

for(const greet of greetings){
    console.log(greet)
}

// Maps

const map = new Map()
map.set('In',"India")
map.set('USA', "Unites states of America")
map.set('Fr',"france")
map.set('In',"India")

console.log(map)

for (const key of map){
    console.log(key)
}

for (const [key , value] of map){
    console.log(key ,':-' ,value)
}

const myObject = {
    'game1':'NFS',
    'game2':'Spiderman'
}

// for(const [key,value] of myObject){
//     console.log(key ,':-' ,value)       // my object is not iterable
// }