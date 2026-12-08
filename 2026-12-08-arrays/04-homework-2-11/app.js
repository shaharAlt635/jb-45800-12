max = +prompt('enter a number')

// 1 -> max
for (current = 1; current <= max; current = current + 1) {
    // 1 -> current
    for (colCurrent = 1; colCurrent <= current; colCurrent = colCurrent + 1) {
        document.write(colCurrent)
    }
    document.write('<br>')
}

// max - 1 -> 1
for (current = max - 1; current >=1 ; current = current - 1) {
// 1 -> current
    for (colCurrent = 1; colCurrent <= current; colCurrent = colCurrent + 1) {
        document.write(colCurrent)
    }
    document.write('<br>')    
}