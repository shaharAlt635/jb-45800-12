grades = [80, 90, 100, 88, 87, 77]

sum = 0
for (offset = 0; offset < grades.length; offset++) {
    sum += grades[offset]
}

console.log(`the average of the grades is ${sum / grades.length}`)
