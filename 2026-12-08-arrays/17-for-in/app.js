// felix = ['felix joestar', '055-555-5555', [80, 90, 100]]
// artem = ['artem k.', '055-444-4444', [70, 85, 100]]
// shahar = ['shahar twito', '055-333-3333', ['html', 'css', 'js'], [80, 90, 60]]

// object is a collection of data of various essences
felix = {
    name: 'felix joestar',
    phone: '055-555-5555',
    grades: [80, 90, 100],
    gender: 'male'
}

for (property in felix) {
    console.log(`felix ${property} is ${felix[property]}`)
}


artem = {
    name: {
        first: 'artem',
        last: 'k.'
    }
}

for (property in artem) {
    console.log(`artem ${property} is ${artem[property]}`)
}
