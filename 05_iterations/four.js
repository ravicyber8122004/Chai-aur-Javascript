const myObject = {
    js:'javascript',
    cpp:'c++',
    ruby:'ruby',
    swift:'swift by apple'
}

for (const key in myObject) {
    console.log(`${key} shortcut is for ${myObject[key]}`)
}

const programming = ["js", "rb" , "py" ,"java","app"]

for(const key in programming){
    console.log(programming[key])
}

// for in loop can't be user on map