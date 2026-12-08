width = +prompt('enter width')
height = +prompt('enter height')

fullLine = ''
for (col = 1; col <= width; col++) {// col = col + 1, can be written as col++
    // fullLine = fullLine + '*'
    fullLine += '*'
}

middleLine = '*'
for (col = 1; col <= width - 2; col++) {// col = col + 1, can be written as col++
    middleLine += ' '
}
middleLine += '*'

// draw the drawing
console.log(fullLine)
for (row = 1; row <= height - 2; row++) {// col = col + 1, can be written as col++
    console.log(middleLine)
}
console.log(fullLine)
