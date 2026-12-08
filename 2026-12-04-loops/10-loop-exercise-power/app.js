// num ^ 4 = num * num * num * num
// num ^ 6 = num * num * num * num * num * num

num = +prompt('enter a number')
power = +prompt('enter a power')

numberOfIterations = 1
result = num
while (numberOfIterations <= power - 1) {
    result = result * num 
    numberOfIterations = numberOfIterations + 1
}

console.log(`${num} power ${power} equals ${result}`)
