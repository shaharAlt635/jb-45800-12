grades = [80, 90, 103, -9, 100, 115, 88, -13, 87, 77]
validGrades = []

for (grade of grades) {
    if (grade >= 0 && grade <= 100) validGrades.push(grade)
}

console.log(`valid grades are ${validGrades}`)



// this should be the output [80, 90, 100, 88, 87, 77]
// &&
// ||
// if (grade < 0 || grade > 100)