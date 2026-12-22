function handleClickButton(buttonType) {
	if (buttonType === "sum") {
		const textarea = document.getElementById("textArea1");
		const textarea2 = document.getElementById("textArea2");
		const textarea3 = document.getElementById("textArea3");

		const numberFromTextarea = Number(textarea.value);
		const numberFromTextarea2 = Number(textarea2.value);
		const numberFromTextarea3 = Number(textarea3.value);

		if (isNaN(numberFromTextarea) || isNaN(numberFromTextarea2) || isNaN(numberFromTextarea3)) {
			alert("Please enter valid numbers");
			return;
		}

		alert(
			"The sum of the number " +
				numberFromTextarea +
				" + " +
				numberFromTextarea2 +
				" + " +
				numberFromTextarea3 +
				" equals: " +
				(numberFromTextarea + numberFromTextarea2 + numberFromTextarea3)
		);
	} else if (buttonType === "average") {
		const textarea = document.getElementById("textArea1");
		const textarea2 = document.getElementById("textArea2");
		const textarea3 = document.getElementById("textArea3");

		const numberFromTextarea = Number(textarea.value);
		const numberFromTextarea2 = Number(textarea2.value);
		const numberFromTextarea3 = Number(textarea3.value);

		if (isNaN(numberFromTextarea) || isNaN(numberFromTextarea2) || isNaN(numberFromTextarea3)) {
			alert("Please enter valid numbers");
			return;
		}
		alert(
			"The average of the numbers " +
				numberFromTextarea +
				", " +
				numberFromTextarea2 +
				", and " +
				numberFromTextarea3 +
				" equals: " +
				Math.round((numberFromTextarea + numberFromTextarea2 + numberFromTextarea3) / 3)
		);
	}
}
