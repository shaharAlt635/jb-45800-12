function handleButtonClick(event) {
	const emailInput = document.getElementById("inputAsEmail");
	const emailInput2 = document.getElementById("emailInput");

	const emailValue = emailInput.value;
	const emailValue2 = emailInput2.value;

	if (!isAnEmailWithoutRegex(emailValue) || !isAnEmailWithoutRegex(emailValue2)) {
		alert("One or both of the emails are not valid.");
		return;
	}

	alert("Email entered: " + emailValue + "\nEmail entered in second input: " + emailValue2);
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
