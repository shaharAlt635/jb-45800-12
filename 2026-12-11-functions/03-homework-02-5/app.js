client = {
    firstName: 'eli',
    familyName: 'cohen',
    email: 'eli@gmail.com',
    phone: '055-555-5555',
    creditCard: {
        type: 'visa',
        number: '4242424242424242',
        valid: '0424',
        cvv: '242'
    }
}

// without for-in
console.log(client.firstName)
console.log(client.familyName)
console.log(client.email)
console.log(client.phone)
console.log(client.creditCard.type)
console.log(client.creditCard.number)
console.log(client.creditCard.valid)
console.log(client.creditCard.cvv)

console.log('===================')

// with for in
for (prop in client) {
    console.log(client[prop])
}
