function createRecipe(event) {
	event.preventDefault();

	const ingredient = document.getElementById("ingredient").value;
	const amount = document.getElementById("amount").value;
	const recipeList = document.getElementById("recipe-list");

	recipeList.innerHTML += `<li>${ingredient} - ${amount}</li>`;

	document.getElementById("ingredient").value = "";
	document.getElementById("amount").value = "";
}

function clearRecipe() {
	const recipeList = document.getElementById("recipe-list");
	recipeList.innerHTML = "";
}

function validateIngredients(ingredients) {
	if (!ingredients || ingredients.length === 0) {
		alert("Please add at least one ingredient.");
		return false;
	}

	for (let ingredient of ingredients) {
		if (!ingredient || ingredient.trim() === "") {
			alert("Please fill in all ingredient fields.");
			return false;
		}
	}

	return true;
}
