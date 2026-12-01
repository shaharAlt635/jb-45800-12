// prompt for a grade
// any grade 60 or above passes
// alert if the grade passes or not
// however...
// grades that are greater than 100 are invalid
// grades that are lower than 0 are invalid
// so make sure to alert also for invalid grades
// possible outputs: pass | fail | invalid

grade = +prompt('enter a grade')

if (grade < 0) {
    alert('invalid')
} else if (grade < 60) {
    alert('fail')
} else if (grade <= 100) {
    alert('pass')
} else {
    alert('invalid')
}