grade = +prompt('enter a grade')

// if i have an if statement
// with both ends doing the same op (alert)
// with different data (fail | pass) depends on the boolean condition
if (grade < 60) {
    alert('fail')
} else {
    alert('pass')
}

// ternary operator allows me to check the boolean in the op itself
// syntax is : boolean expression ? any value : any value
alert(grade < 60 ? 'fail' : 'pass')