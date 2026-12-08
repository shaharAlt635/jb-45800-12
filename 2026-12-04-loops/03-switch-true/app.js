grade = +prompt('enter a grade')

switch (true) {
    case grade >= 0 && grade <= 59:
        alert('fail')
        break
    case grade >= 60 && grade <= 69:
        alert('D')
        break
    case grade >= 70 && grade <= 79:
        alert('C')
        break
    case grade >= 80 && grade <= 89:
        alert('B')
        break
    case grade >= 90 && grade <= 99:
        alert('A')
        break
    case grade == 100:
        alert('A+')
        break
    default:
        alert('invalid grade')
        break
}