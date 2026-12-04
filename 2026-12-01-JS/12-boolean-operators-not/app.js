number1 = +prompt('enter a number')
number2 = +prompt('enter another number')
number3 = +prompt('enter yet another number')

isNumber1Smallest = number2 > number1 && number3 > number1

if (!isNumber1Smallest) {
    alert('number1 is not the smallest')
} else {
    alert('number1 is the smallest')
}