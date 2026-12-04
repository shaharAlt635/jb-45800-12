// console.log how many candles in total 
// do we use in Hannukah

dayNumber = 1
totalCandles = 0
while (dayNumber <= 8) {
    totalCandles = totalCandles + dayNumber + 1
    dayNumber = dayNumber + 1
}

console.log(`we light ${totalCandles} candles in Hannukah`)

