users = [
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
userId = +prompt('enter a user id')
numberOfFollowers = 0
for (user of users) {
    // console.log(user)
    for (followee of user.following) {
        // console.log(followee)
        if (followee == userId) numberOfFollowers++
    }
}

console.log(`user with id ${userId} has ${numberOfFollowers} followers`)
