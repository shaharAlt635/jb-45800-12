digit = +prompt('enter a digit')

switch (digit) {
    case 1:
    case 3:
    case 5:
    case 7:
    case 9:
        alert('odd')
        break
    case 2:
    case 4:
    case 6:
    case 8:
        alert('even')
        break
    default:
        alert('invalid')
        break
}