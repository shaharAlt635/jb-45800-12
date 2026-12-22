function textAreaKeyPressed() {
	const availableColors = ["red", "green", "blue", "yellow", "White", "purple"];

	const randomIndex = Math.floor(Math.random() * availableColors.length);
	const randomColor = availableColors[randomIndex];

	document.querySelector("textarea").style.backgroundColor = randomColor;
}
