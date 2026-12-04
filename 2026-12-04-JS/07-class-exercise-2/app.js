// prompt for a number
// output the next 5 numbers.
// for example, if the user prompts 10
// output: 11, 12, 13, 14, 15

numberSelected = +prompt("Enter a number");

while (numberSelected <= 100) {
	console.log(numberSelected);

	numberSelected++;
}
