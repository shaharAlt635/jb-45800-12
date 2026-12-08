/*
8415 
8 + 4 + 1 + 5


8415 % 10 841, 5
841 % 10 84, 1
84 % 10 8, 4
8 % 10 0, 8


*/

num = +prompt('enter a number')

current = num
result = 0

while (current >= 1) {
    console.log(`current is ${current}`)
    lastDigit = current % 10
    console.log(`lastDigit is ${lastDigit}`)
    current = (current - lastDigit) / 10 
    console.log(`current became ${current}`)
    result = result + lastDigit
    console.log(`result is ${result}`)

}

console.log(`sum of digits of ${num} is ${result}`)

