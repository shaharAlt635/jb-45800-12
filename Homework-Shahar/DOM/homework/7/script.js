function textAreaKeyPressed() {
    let availableColors = ["red", "green", "blue", "yellow", "White", "purple"];

    const textArea = document.querySelector("textarea");

    if (textArea.style.backgroundColor) {
        const lastColorIndex = availableColors.indexOf(
            textArea.style.backgroundColor,
            -1,
        );

        if (lastColorIndex > -1) {
            availableColors.splice(lastColorIndex, 1);
        }
    }

    const randomIndex = Math.floor(Math.random() * availableColors.length);
    const randomColor = availableColors[randomIndex];

    textArea.style.backgroundColor = randomColor;
}
