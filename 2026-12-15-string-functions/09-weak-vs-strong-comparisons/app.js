const pavelAge = 29
const felixAge = '29'

// weak comparison
console.log(pavelAge == felixAge) // true

// strong comparison
console.log(pavelAge === felixAge) // false

const pavel = {
    name: 'pavel',
    age: 29
}

const felix = {
    name: 'pavel',
    age: 29
}

// weak
console.log(pavel == felix)

// strong
console.log(pavel === felix)

// when JavaScript compares objects, it compares the address in the memory
// where the object is stored, not the object values!!!

console.log(pavel == pavel)
console.log(pavel === pavel)


function getAbsolute(num) {
    return num >= 0 ? num : -num
}

const someFunction = getAbsolute
console.log(someFunction == getAbsolute)
console.log(someFunction === getAbsolute)

console.log(someFunction(-3))

// from now on we will use ONLY strong comparison
// ===
// !==
// >==
// <==
// >
// <



