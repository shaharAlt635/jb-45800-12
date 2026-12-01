// prompt for a digit name
// e.g. one, two, three, four, five
// alert the numerical value of the input

// string comparison is done using ==
// someVariable == 'two'

digit = prompt('enter a digit name')

// if (digit == 'one') {
//     alert(1)
// } else if (digit == 'two') {
//     alert(2)
// } else if (digit == 'three') {
//     alert(3)
// } else if (digit == 'four') {
//     alert(4)
// } else if (digit == 'five') {
//     alert(5)
// } else {
//     alert('invalid')
// }

switch (digit) {
    case 'one':
        alert(1)
        break
    case 'two':
        alert(2)
        break
    case 'three':
        alert(3)
        break
    case 'four':
        alert(4)
        break
    case 'five':
        alert(5)
        break
    default:
        alert('invalid')
        break
}