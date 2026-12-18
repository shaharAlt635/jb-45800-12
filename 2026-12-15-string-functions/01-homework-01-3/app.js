const locations = []
for (let i = 1; i <= 3; i++) {
    const latitude = prompt('enter latitude')
    const longitude = prompt('enter longitude')
    // locations.push({
    //     latitude: latitude,
    //     longitude: longitude
    // })
    // If the property name and the variable that
    // holds the value are the same, JavaScript allows
    // me to omit one of them
    locations.push({
        latitude,
        longitude
    })
}
console.log(locations)