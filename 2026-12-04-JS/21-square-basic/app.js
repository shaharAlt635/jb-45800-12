// prompt the user for a number
// draw a rectangle of '***********'
// with the user input as number of rows

// if user inputs 3, output should be:
// ***********
// ***********
// ***********

numberOfRows = +prompt('how many rows?')

for (row = 1; row <= numberOfRows; row = row + 1) {
    console.log('***********')
}