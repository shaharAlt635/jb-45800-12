function getArrayMax(arr) {
    let max = -Infinity
    for (const item of arr) {
        if (item > max) max = item
    }
    return max
}

function getArrayMin(arr) {
    let min = Infinity
    for (const item of arr) {
        if (item < min) min = item
    }
    return min
}

function getArrayMinAndMax(arr) {
    let max = -Infinity
    let min = Infinity

    for (const item of arr) {
        if (item > max) max = item
        if (item < min) min = item
    }

    return {min, max}
}

const arr = [12, 54, 67, 23, 98, 54]

const max = getArrayMax(arr)
console.log(`max is ${max}`)

const min = getArrayMin(arr)
console.log(`min is ${min}`)

const minMax = getArrayMinAndMax(arr)
console.log(`min is ${minMax.min}, max is ${minMax.max}`)
