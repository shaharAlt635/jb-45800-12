function getAbsolute(num) {
    return num >= 0 ? num : -num
}

// const num = +prompt('enter a number')
num = [34,56,78]
console.log(`the absolute value of ${num} is ${getAbsolute(num)}`)