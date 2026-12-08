grades = [80, 90, 100, 88, 87, 77]

max = 0
for (offset = 0; offset < grades.length; offset++) {
    if (grades[offset] > max) max = grades[offset]
}

console.log(`the max grade is ${max}`)
