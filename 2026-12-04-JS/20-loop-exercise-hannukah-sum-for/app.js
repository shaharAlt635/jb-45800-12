// console.log how many candles in total 
// do we use in Hannukah


totalCandles = 0
for (dayNumber = 1; dayNumber <= 8; dayNumber = dayNumber + 1) {
    totalCandles = totalCandles + dayNumber + 1
}

console.log(`we light ${totalCandles} candles in Hannukah`)

