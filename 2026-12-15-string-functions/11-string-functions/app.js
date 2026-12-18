const someString = 'Come on to Jamaica man, we can have a lot of fun'
const someString2 = ' Come on to Jamaica man, we can have a lot of fun '

// upper case the entire string
console.log(someString.toUpperCase())

// lower case the entire string
console.log(someString.toLowerCase())

// starts with
console.log(someString.startsWith('Come')) // case sensitive
console.log(someString.startsWith('come')) // case sensitive
console.log(someString.startsWith('Co')) // case sensitive
console.log(someString.toLowerCase().startsWith('come')) // case insensitive
console.log(someString.toUpperCase().startsWith('COME')) // case insensitive

// ends with
console.log(someString.endsWith('fun')) // case sensitive
console.log(someString.endsWith('FUN')) // case sensitive
console.log(someString.endsWith('n')) // case sensitive

// includes
console.log(someString.includes('fun')) // case sensitive
console.log(someString.includes('a man, w')) // case sensitive
console.log(someString.includes('a man w')) // case sensitive
console.log(someString.includes('a man,w')) // case sensitive

// indexOf
console.log(someString.indexOf('Come')) // case sensitive
console.log(someString.indexOf('fun')) // case sensitive
console.log(someString.indexOf('London')) // case sensitive


// beware of using indexOf in a truthy manner
if (someString.indexOf('London')) console.log('London is included') // <- this is wrong, beware
if (someString.indexOf('London') !== -1) console.log('London is included') // <- this is the right way
else console.log('London is NOT included')   

// substring
console.log(someString.substring(0, 10))
console.log(someString.substring(10, 20))
console.log(someString.substring(10))

// 
const indexOfJamaica = someString.indexOf('Jamaica')
const substr = someString.substring(indexOfJamaica, indexOfJamaica + 'Jamaica'.length)
console.log(substr)

// implement startsWith using substring
console.log(someString.startsWith('Come')) // case sensitive
console.log(someString.substring(0,4)) // case sensitive
console.log(someString.substring(0,4) === 'Come') // case sensitive

// trim
const untrimmedString = '  shahar      '
console.log(untrimmedString.length)
console.log(untrimmedString)
console.log(untrimmedString.trim().length)
console.log(untrimmedString.trim())
console.log(someString.trim()) // trim does NOT remove inner spaces
console.log(someString2.trim()) 






