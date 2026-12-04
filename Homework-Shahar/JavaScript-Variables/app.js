let homeworkExercise = 9;

let functions = [
	() => {
		let numEntered = +prompt("Enter a number to get its squared result");

		if (numEntered) {
			alert("The squared root is " + numEntered * numEntered);
		} else {
			alert("You entered a non valid number!!!");
		}
	},
	() => {
		let numOne = +prompt("type 1/3 numbers to multiply with them self");
		let numTwo = +prompt("type 2/3 numbers to multiply with them self");
		let numThree = +prompt("type 3/3 numbers to multiply with them self");

		alert("The multiplied result is " + numOne * numTwo * numThree);
	},
	() => {
		let numOne = +prompt("Enter 1/2 number to divide by one of another");
		if (!numOne) {
			alert("You entered a non valid number!!!");
			numOne = +prompt("Enter a valid 1/2 number to divide by one of another");
		}

		let numTwo = +prompt("Enter 2/2 number to divide by one of another");
		if (!numTwo) {
			alert("You entered a non valid number!!!");
			numTwo = +prompt("Enter a valid 2/2 number to divide by one of another");
		}

		alert(`
            The division result of num1 by num2 is ${numOne / numTwo} 
            The division result of num2 by num1 is ${numTwo / numOne}`);
	},
	() => {
		firstName = prompt("enter first name");
		lastName = prompt("enter last name");
		phoneNumber = prompt("enter your phone number");
		email = prompt("enter your email");
		if (email == undefined || typeof email !== "string" || !email.includes("@")) {
			alert("Not a real email");
		} else {
			alert(`                                                                     
                First name: ${firstName}                                
                Last name: ${lastName}
                Email: ${email}                                                   
                Phone: ${phoneNumber}                                      
            `);
		}
	},
	() => {
		firstName = prompt("enter first name");
		lastName = prompt("enter last name");
		phoneNumber = prompt("enter your phone number");
		email = prompt("enter your email");
		if (email == undefined || typeof email !== "string" || !email.includes("@")) {
			alert("Not a real email");
		} else {
			alert(`                                                                     
                Fullname: ${firstName} ${lastName}                                
                Email: ${email}, Phone number: ${phoneNumber}                                      
            `);
		}
	},
	() => {
		let stringNum = prompt("Enter a more than 2 digit number");

		if (!Number(stringNum)) {
			alert("I said enter a number!! Try Again");
			return;
		}

		// let lastDigit = stringNum[stringNum.length - 1];

		let lastDigit = stringNum.charAt(stringNum.length - 1);

		alert("The last digit is " + lastDigit);
	},
	() => {
		let num1 = +prompt("Enter 1/4 numbers to see their amount");
		let num2 = +prompt("Enter 2/4 numbers to see their amount");
		let num3 = +prompt("Enter 3/4 numbers to see their amount");
		let num4 = +prompt("Enter 4/4 numbers to see their amount");

		alert("The amount of the four together are " + (num1 + num2 + num3 + num4));
	},
	() => {
		let length = +prompt("Enter the length of the box");
		let width = +prompt("Enter the width of the box");
		let height = +prompt("Enter the height  of the box");

		alert(`The box volume is ${length * width * height}`);
	},
	() => {
		let radius = +prompt("Enter a circle radius");

		alert(
			`
            The circle circumference is ${2 * Math.PI * radius}
            The circle surface is ${Math.PI * radius * radius}
            `
		);
	}
];

console.log(homeworkExercise - 1, typeof functions[homeworkExercise - 1]);
if (typeof functions[homeworkExercise - 1] == "function") {
	functions[homeworkExercise - 1]();
}
