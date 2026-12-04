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


row = ''
for (currentRow = 1; currentRow <= size; currentRow = currentRow + 1) {
    row = `${row}*`
    console.log(row)
}