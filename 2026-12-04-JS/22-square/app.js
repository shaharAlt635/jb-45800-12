// prompt the user for number of rows
// AND for number of columns
// draw a rectangle accordingly
// e.g. if user inputs 4 rows and 6 columns
// we draw:
// ******
// ******
// ******
// ******

numberOfRows = +prompt('how many rows?')
numberOfColumns = +prompt('how many columns?')

// text = '***'
// text = text + '*'
// text = `${text}*`

for (rowNum = 1; rowNum <= numberOfRows; rowNum = rowNum + 1) {
    
    row = ''
    for (col = 1; col <= numberOfColumns; col = col + 1) {
        row = row + '*'
    }
    console.log(row)
}

