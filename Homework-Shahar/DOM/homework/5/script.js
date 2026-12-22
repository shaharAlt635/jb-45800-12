function handleButtonClick() {
	event.preventDefault();

	const emailInput = document.getElementById("email");
	const emailValue = emailInput.value;

	if (!emailValue || !isAnEmailWithoutRegex(emailValue)) {
		const errorSpan = document.getElementById("errorSpan");
		errorSpan.style.display = "block";
		return;
	} else {
		const errorSpan = document.getElementById("errorSpan");
		errorSpan.style.display = "none";
	}

	alert("Email entered: " + emailValue);
}

function isAnEmailWithoutRegex(email) {
	const emailLetterExists = email.indexOf("@") !== -1;
	const dotLetterExists = email.lastIndexOf(".") !== -1;
	const enoughLength = email.length > 5;

	if (emailLetterExists && dotLetterExists && enoughLength) {
		return true;
	}

	return false;
}
