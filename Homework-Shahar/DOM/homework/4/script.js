function handleButtonClick(event) {
	const firstNameInput = document.getElementById("firstName");
	const firstNameValue = firstNameInput.value;

	const lastNameInput = document.getElementById("lastName");
	const lastNameValue = lastNameInput.value;

	if (!firstNameValue || !lastNameValue) {
		alert("Both first name and last name must be entered.");
		return;
	}

	alert("First Name entered: " + firstNameValue + "\nLast Name entered: " + lastNameValue);
}
