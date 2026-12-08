// felix = ['felix joestar', '055-555-5555', [80, 90, 100]]
// artem = ['artem k.', '055-444-4444', [70, 85, 100]]
// shahar = ['shahar twito', '055-333-3333', ['html', 'css', 'js'], [80, 90, 60]]

// object is a collection of data of various essences
felix = {
    name: 'felix joestar',
    phone: '055-555-5555',
    grades: [80, 90, 100]
}

console.log(felix)

// access an object property
console.log(`felix phone is ${felix.phone}`)

// modify property value
felix.phone = '054-222-2222'
console.log(`felix phone is ${felix.phone}`)

// add a property
felix.gender = 'male'
console.log(felix)

// remove a property
delete felix.gender
console.log(felix)

// i can access a property using an array notation:
console.log(felix.name)
console.log(felix['name'])

// why i need the 2nd option?
// sometimes i will have the property name as data
propertyName = 'phone'
console.log(felix.propertyName) // <- undefined
console.log(felix['propertyName']) // <- undefined
console.log(felix[propertyName]) // <- undefined

// artem = ['artem k.', '055-444-4444', [70, 85, 100]]
artem = {
    name: 'artem k.'
}

artem = {
    firstName: 'artem',
    lastName: 'k.'
}

artem = {
    name: {
        first: 'artem',
        last: 'k.'
    }
}

console.log(artem.name.first)
