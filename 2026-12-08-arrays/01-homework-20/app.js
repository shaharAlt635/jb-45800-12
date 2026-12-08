// currentMax = -Infinity
currentMax = -1
for (iteration = 1 ; iteration <= 10 ; iteration = iteration + 1) {
    num = +prompt('enter a number')
    if (num > currentMax) currentMax = num
}

console.log(`max number is ${currentMax}`)
