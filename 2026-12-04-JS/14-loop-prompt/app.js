// prompt for a number
// display the number^2
// prompt for another number and display the number ^ 2,
// and continue doing so, until the user inputs 0

num = +prompt('enter a number')
while (num != 0) {
    console.log(`${num}^2=${num*num}`)
    num = +prompt('enter a number')
}