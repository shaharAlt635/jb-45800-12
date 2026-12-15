function calculateArrayAverage(arr) {
    let sum = 0
    for (const item of arr) {
        sum += item
    }
    return sum / arr.length
}

const grades = [90, 100, 97, 88, 77]
const gradesAverage = calculateArrayAverage(grades)

console.log(`grades average is ${gradesAverage}`)

const ages = [12, 14, 15, 13, 14]
const agesAverage = calculateArrayAverage(ages)

console.log(`ages average is ${agesAverage}`)

const someAverage3 = calculateArrayAverage([]) 
const someAverage2 = calculateArrayAverage(12) 
const someAverage = calculateArrayAverage()
