infoFromBrowser = localStorage.getItem('usersList')
console.log(infoFromBrowser)
console.log(JSON.parse(infoFromBrowser))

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

localStorage.setItem('usersList', JSON.stringify(users))