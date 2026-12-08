// lets say i am a teacher
// and i have 4 students
// and i want to grade each student
grade1 = 80
grade2 = 90
grade3 = 100
grade4 = 88
grade5 = 87
grade6 = 77

average = (grade1 + grade2 + grade3 + grade4 + grade5 + grade6) / 6

// []
grades = [80, 90, 100, 88, 87, 77]
console.log(grades)

console.log(`the 3rd grade is ${grades[2]}`)
console.log(`the 6th grade is ${grades[5]}`)

// change a value in an array
grades[5] = 83
console.log(grades)

grades[2] = 98
console.log(grades)

// add items to an array
grades.push(71)
console.log(grades)

console.log(`array length is ${grades.length}`)
grades.push(90)
console.log(`array length is ${grades.length}`)

// remove items from an array
value = grades.pop()
console.log(grades)
console.log(`i just removed this grade from the array: ${value}`)

// 
grades.push('fail')
console.log(grades)
