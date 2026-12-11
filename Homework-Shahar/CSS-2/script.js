// number1 = +prompt("enter a number1 to multiply with number 2")
// number2 = +prompt("enter number 2")

// alert(number1 * number2)

// number = +prompt("enter a number to be squared")

// alert(number * number)

// firstName = prompt("enter first name")
// lastName = prompt("enter last name")
// phoneNumber = prompt("enter your phone number")
// email = prompt("enter your email")

// if (email == undefined || typeof(email) !== String || !email.include("@")) {
//     alert("Not a real email")
// } else {

// alert(`
//     Your fullname - ${firstName} ${lastName}
//     Your phone number - ${phoneNumber}
//     Your email - ${email}
// `)}

// number1 = +prompt("enter number");
// number2 = +prompt("enter number");

// if (number1 === number2) {
//     alert(`number1 is equal to number2`);
// } else {
//     if (number1 > number2) {
//         alert(`number1 (${number1}) is bigger than number2 (${number2})`);
//     } else {
//         alert(`number2 (${number2}) is bigger than number1 (${number1})`);
//     }
// }

let grade = +prompt("enter your exam grade");

if (grade > 100 || grade < 0) {
    alert("Invalid");
} else {
    if (grade >= 60) {
        alert("You passed!!!");
    } else {
        alert("You failed :(");
    }
}
