grades = [80, 90, 100, 88, 87, 77]

// an example of finding the minimum value
// using a simple for loop
min = 100
for (offset = 0; offset < grades.length; offset++) {
    if (grades[offset] < min) min = grades[offset]
}
console.log(`the min grade is ${min}`)

// the exact same implementation using a for-of loop
// the for-of loop is a special loop used to 
// scan arrays from 1st item to last
min = 100
for (grade of grades) {
    if (grade < min) min = grade
}
console.log(`the min grade is ${min}`)
