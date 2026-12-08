// prompt for a number
// output the next 7 numbers.
// for example, if the user prompts 10
// output: 11, 12, 13, 14, 15

num = +prompt('enter a number')


console.log(num + 1)
console.log(num + 2)
console.log(num + 3)
console.log(num + 4)
console.log(num + 5)
console.log(num + 6)
console.log(num + 7)
console.log(num + 8)
console.log(num + 9)
console.log(num + 10)
console.log(num + 11)
console.log(num + 12)
console.log(num + 13)


console.log('**************')
// while (some condition is met) {
//     do something
// }

// loops characteristics

// a variable that changes during the loop and has an intial value
something = 1
// a loop condition that is dependant on this variable
while (something <= 13) {
    console.log(num + something)
    // changing the loop variable
    something = something + 1
}
