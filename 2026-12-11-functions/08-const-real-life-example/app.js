const users = [
    {
        id: 1,
        name: 'Alice',
        following: [25, 46, 106]
    },
    {
        id: 2,
        name: 'Bob',
        following: [78, 46, 25]
    },
    {
        id: 3,
        name: 'Diana',
        following: [25, 106, 79, 1]
    }
]

// prompt for a user id
// calculate how many followers does this user have
const userId = +prompt('enter a user id')
numberOfFollowers = 0
for (const user of users) {
    
    // console.log(user)
    for (const followee of user.following) {
        // console.log(followee)
        if (followee == userId) numberOfFollowers = numberOfFollowers + 1
    }
}

console.log(`user with id ${userId} has ${numberOfFollowers} followers`)
