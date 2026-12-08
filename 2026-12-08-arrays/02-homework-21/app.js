// currentMin = Infinity
currentMin = 1000000000
for (iteration = 1 ; iteration <= 10 ; iteration = iteration + 1) {
    num = +prompt('enter a number')
    if (num < currentMin) currentMin = num
}

console.log(`min number is ${currentMin}`)
