function gerenrateRandomNumber(max) {
    return Math.floor(Math.random() * max) + 1
}

function generateArrayOfRandomNumbers(length) {
    const result = []
    for (let i=1; i <= length; i++ ) {
        result.push(gerenrateRandomNumber(100))
    }
    return result
}

console.log(generateArrayOfRandomNumbers(5))
console.log(generateArrayOfRandomNumbers(15))
console.log(generateArrayOfRandomNumbers(25))