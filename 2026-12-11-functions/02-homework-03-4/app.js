numbers = []

for (count = 1; count <= 100; count ++) {
    numbers.push(Math.floor(Math.random() * 100) + 1)
}

// 1
result = ''
for (num of numbers) {
    result += `${num} | `
}
console.log(result)

// 9
sum = 0
for (num of numbers) {
    sum += num
}
average = sum / numbers.length
console.log(`average is ${average}`)

largetThanAverage = []
for (num of numbers) {
    if (num > average) largetThanAverage.push(num)
}

console.log(`larger than average: ${largetThanAverage}`)

numberOfOdds = 0
for (num of numbers) {
    if (num % 2 == 0) numberOfOdds++
}

console.log(`we have ${numberOfOdds} odd numbers in the array`)

