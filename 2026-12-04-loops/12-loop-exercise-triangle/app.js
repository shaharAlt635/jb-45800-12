// get number as user input
// number will describe the height of a triangle
// user input 6
// *
// **
// ***
// ****
// *****
// ******

// '' + '*'
// '' + '*' + '*'
// '' + '*' + '*' + '*'

size = +prompt('enter triangle size')

currentRow = 1
row = ''
while (currentRow <= size) {
    row = `${row}*`
    console.log(row)
    currentRow = currentRow + 1
}