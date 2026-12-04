// a for loop is a special case of loop
// where i know the number of iterations in advance
// i can use the for loop to generate
// the same logic with less code

num = +prompt('enter a number')

// the while version:
something = 1 // loop variable initializtion
while (something <= 7) { // loop condition
    console.log(num + something)
    something = something + 1 // loop variable modification
}

console.log('****************')

// the for version:
//   1. initial value.  2. loop condition   3. increment
for (something = 1 ; something <= 7 ; something = something + 1) {
    console.log(num + something)
}
