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


something = 1 // loop variable initializtion
while (something <= 7) { // loop condition
    console.log(num + something)
    something = something + 1 // loop variable modification
}
