function sendForm(event) {
	event.preventDefault();

	const name = document.getElementById("name").value;
	const lastname = document.getElementById("lastname").value;
	const email = document.getElementById("email").value;
	const phone = document.getElementById("phone").value;
	const message = document.getElementById("message").value;
	const errorMessageElement = document.getElementById("error-message");

	let errorMessage = "";
	if (!name || !lastname || !email || !phone || !message) {
		errorMessage = "All fields are required.";
		errorMessageElement.textContent = errorMessage;
		return;
	}

	// if (!validateEmailFormat(email)) {
	// 	errorMessage = "Please enter a valid email address.";
	// 	errorMessageElement.textContent = errorMessage;
	// 	return;
	// }

	// if (!validatePhoneNumber(phone)) {
	// 	errorMessage = "Please enter a valid phone number.";
	// 	errorMessageElement.textContent = errorMessage;
	// 	return;
	// }

	errorMessageElement.textContent = "";
	alert("Form submitted successfully!");
}

// function validateEmailFormat(email) {
// 	const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// 	return emailPattern.test(email);
// }

// function validatePhoneNumber(phone) {
// 	const phonePattern = /^\+?[0-9]{10,15}$/;
// 	return phonePattern.test(phone);
// }
