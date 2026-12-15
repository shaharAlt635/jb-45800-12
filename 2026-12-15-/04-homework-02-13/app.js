function getNumberFromUser(numberMeaning) {
    return +prompt(`enter ${numberMeaning}`)
}

function getLine(length) {
    let line = ''
    for (let i=0; i <= length; i++) {
        line += '*'
    }
    return line
}

function drawRectangle(width, height) {
    const line = getLine(width)
    for (let row = 1; row <= height; row++) {
        console.log(line)
    }
}

function main() {
    const width = getNumberFromUser('width')
    const height = getNumberFromUser('height')

    drawRectangle(width, height)
}

main()

