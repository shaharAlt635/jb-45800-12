grades = [80, 90, 100, 88, 87, 77]

min = 100
for (offset = 0; offset < grades.length; offset++) {
    if (grades[offset] < min) min = grades[offset]
}

console.log(`the min grade is ${min}`)
