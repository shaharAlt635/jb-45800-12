// calcPower = function (number, power) {
// 	return number * power;
// };

// console.log(calcPower(5, 5));

// ---------------------

// function averageNumber(numberArray) {
// 	let maxNumbers = 0;
// 	for (const number of numberArray) {
// 		maxNumbers += number;
// 	}

// 	return Math.floor(maxNumbers / numberArray.length);
// }

// console.log(averageNumber([5, 6, 7, 8, 9, 12]));
// console.log(averageNumber([10, 11, 22, 44, 55, 77]));
// console.log(averageNumber([54, 55, 66, 77, 88, 99]));

// ---------------------

// function lowestNumber(numberArray) {
// 	let lowerNumber = numberArray[0];
// 	for (const number of numberArray) {
// 		if (number < lowerNumber) {
// 			lowerNumber = number;
// 		}
// 	}

// 	return lowerNumber;
// }

// console.log(lowestNumber([5, 6, 7, 8, 9, 12]));
// console.log(lowestNumber([10, 11, 22, 44, 55, 77]));
// console.log(lowestNumber([54, 55, 66, 2, 88, 99]));

// ---------------------

// const coordination = [
// 	{
// 		x: 14.123,
// 		y: 124.61
// 	}
// ];

// const coordination2 = [[123.241, 512.561]];

// ---------------------

// function shortestString(stringArray) {
// 	let longestStringLength = 0;

// 	for (const string of stringArray) {
// 		if (string.length > longestStringLength) {
// 			longestStringLength = string.length;
// 		}
// 	}

// 	return longestStringLength;
// }

// console.log(shortestString(["asdasdasddsadhhkkkkkkkka", "fsdfs", "4112399924sdfvsdf"]));

// ---------------------

// function drawWidthForRow(widthRequested) {
// 	let row = ``;
// 	for (let widthIndex = 0; widthIndex < widthRequested; widthIndex++) {
// 		row = `${row}*`;
// 	}
// 	return row;
// }

// function drawRect(height) {
// 	const rowWidth = drawWidthForRow(width);
// 	let rect = ``;
// 	for (let index = 0; index < height; index++) {
// 		rect = rect + rowWidth + "\n";
// 	}

// 	console.log(rect);
// }

// const height = 5; //+prompt("enter height");
// const width = 5; //+prompt("enter width");

// drawRect(height, width);

// ---------------------

function getAbsolute(number) {
	return (number < 0 && -number) || number;
}

console.log(getAbsolute(-54124));
