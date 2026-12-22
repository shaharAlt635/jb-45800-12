function handleClick() {
	const textarea = document.getElementById("textArea");

	const numberFromTextarea = Number(textarea.value);

	if (isNaN(numberFromTextarea)) {
		alert("Please enter a valid number");
		return;
	}

	alert("The square cube by 3 of the number " + numberFromTextarea + " equals: " + numberFromTextarea ** 3);

	textarea.classList.add("redTextArea");
}
