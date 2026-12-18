const firstName = prompt('enter your name')
// if (firstName !== '') console.log(`your name is ${firstName}`)
if (firstName) console.log(`your name is ${firstName}`)

const age = +prompt('enter your age')    
// if (age > 0) console.log(`your age is ${age}`)
if (age) console.log(`your age is ${age}`)

let someObject = {name: 'yossi', age: 34, salary: 1000}
// if (someObject.salary !== undefined) console.log(`the value of someObject.salary is ${someObject.salary}`)
if (someObject.salary) console.log(`the value of someObject.salary is ${someObject.salary}`)

// let someOtherObject = {name: 'yossi', age: 34, salary: null}
// if (someObject.salary !== null) console.log(`the value of someOtherObject.salary is ${someOtherObject.salary}`)