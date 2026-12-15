// if i want to protect a variable from re-assigment, i can declare it as const (constant)
const age = +prompt('enter your age')

// error:
// age = +prompt('enter your age')

// error:
// age = age + 1

// error:
// age = age + 1

// const protects variables from re-assignment
// i.e you can't `age =` after you amde age a const
console.log(`your age is ${age}`)

const users = ['bob', 'diana', 'alice']
for (const user of users) {
    console.log(user)
}
console.log(users)

// JavaScript will now not allow this:
// users = 3 + 5
console.log(users)
for (const user of users) {
    console.log(user)
}

// i can modify the array using push, pop etc. as these are NOT re-assignments
users.push('Charlie')
console.log(users)
// this is a re-assignment to an item in the array, not to the array itself,
// so it is allowed
users[1] = 'Diana'
console.log(users)


const student = {
    id: 1, 
    name: {
        first: 'israel',
        last: 'isareli'
    }
}

console.log(student)

// cannot re-assign to a const object
// student = {
//     id: 2,
//     name: {
//         first: 'israelit',
//         last: 'isarelit'
//     }

// }

// console.log(student)

student.name.first = 'Isarelit'
console.log(student)

student.phone = '055-555-5555'
console.log(student)

// in arrays and objects, the const proptects only from re-assignment
// to the var itself. it ALLOWS re-assignment to items and properties within
