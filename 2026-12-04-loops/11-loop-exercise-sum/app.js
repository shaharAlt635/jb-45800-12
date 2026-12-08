// to sum all numbers up to an input
// user inputs 6
// we need to calculate 0+1+2+3+4+5+6
// user inputs 2
// we need to calc 1+2
// user input 4
// we need to calc 1+2+3+4

num = +prompt('enter a number')

// loop variable
numberOfIterations = 1
result = 0
// loop condition
while (numberOfIterations <= num) {
    // loop operation
    result = result + numberOfIterations
    // loop variable modification
    numberOfIterations = numberOfIterations + 1
}

console.log(`sum of all numbers up to ${num} is ${result}`)