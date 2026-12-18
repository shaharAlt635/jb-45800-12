function getAbsolute(num) {

    if (typeof num != 'number') {
        alert('wrong type of input')
        return false
    }
    // because JavaScript cannot enforce types on fucntion arguments
    // we must have a way to examine the input that the function receives.
    // if the input does not comply with the function original intention
    // we must report that, instead of providing wrong returns
    return num >= 0 ? num : -num
}

// const num = +prompt('enter a number')
num = [34,56,78]
// console.log(`the absolute value of ${num} is ${getAbsolute(num)}`)

// typeof

// number
const someNumber = 9
console.log(`type of ${someNumber} is ${typeof someNumber}`)

// string
const someString = 'fgjdfhgjkdfhgkjdfh'
console.log(`type of ${someString} is ${typeof someString}`)

// boolean
const someBoolean = true
console.log(`type of ${someBoolean} is ${typeof someBoolean}`)

// object
const someObject = {
    name: 'pavel',
    age: 29
}
console.log(`type of ${someObject} is ${typeof someObject}`)

// array
const someArray = [45, 56, 78]
console.log(`type of ${someArray} is ${typeof someArray}`)

// undefined
let someVar
console.log(`type of ${someVar} is ${typeof someVar}`)

// null
let someOtherVar = null
console.log(`type of ${someOtherVar} is ${typeof someOtherVar}`)

// 
console.log(`type of ${getAbsolute} is ${typeof getAbsolute}`)

