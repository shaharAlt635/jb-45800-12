// prompt for two numbers
// alert the biggest (ignore eqaulity) (23 is bigger)
// write the shortest code possible

num1 = +prompt('enter a number')
num2 = +prompt('enter another number')

// syntax:   if      ? true value : false value
bigger = num1 > num2 ? num1 : num2

// if(num1 > num2) {
//     bigger = num1
// } else {
//     bigger = num2
// }

alert(`${bigger} is bigger`)
alert(`${num1 > num2 ? num1 : num2} is bigger`)
