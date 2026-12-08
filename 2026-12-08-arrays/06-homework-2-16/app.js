num = +prompt('enter a number')

for (row = 1; row <= num; row++) {
    // loop for blanks
    for (col = 1; col <= num - row; col++) {
        document.write('&nbsp;')
    }
    // loop for 1 -> n
    for (col = 1; col <= row; col++) {
        document.write(col)
    }

    // loop for n-1 -> 1
    for (col = row - 1; col >=1; col--) {
        document.write(col)
    }

    document.write('<br>')
}

