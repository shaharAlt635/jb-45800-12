grades = [80, 90, 100, 88, 87, 77]

// max = grades[0] <- Rabin's tip
max = 0
for (grade of grades) {
    if (grade > max) max = grade
}

console.log(`the max grade is ${max}`)
