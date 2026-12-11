const grades = [23, 33, 45]
const likes = [12, 44, 13]
const age = 23

console.log(`grades are ${grades}`)

if (age > 18) {
    let sum = 0
    for (const grade of grades) {
        sum += grade
    }
    // i can't alert grade here, becasue grade is scoped to the loop on lines 9-11
    // alert(grade)
    console.log(`grade average is ${sum / grades.length}`)
}

if (age > 12) {
    // this sum is a completelty different sum variable
    // than the one in the previous loop
    let sum = 0
    for (const like of likes) {
        sum += like
    }
    console.log(`likes average is ${sum / likes.length}`)
}

console.log(`likes average is ${sum / grades.length}`)

// in older JavaScript we may encounter the `var` modifier
// this is an old method, don't use it!
// var sum = 0
// sum = 0
