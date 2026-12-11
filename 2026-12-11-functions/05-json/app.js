users = [
    {
        "id": 1,
        "name": "Alice",
        "following": [25, 46, 106]
    },
    {
        "id": 2,
        "name": "Bob",
        "following": [78, 46, 25]
    },
    {
        "id": 3,
        "name": "Diana",
        "following": [25, 106, 79, 1]
    }
]

// this is the javascript object:
console.log(users)

// i want to turn it into a JSON so i can share it with another app:
json = JSON.stringify(users)
console.log(json)

// lets say we received some json from some other app
// we can use it in our JavaScript code as JavaScript object:
obj = JSON.parse(json)
console.log(obj)
