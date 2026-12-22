function addArticle(event) {
	event.preventDefault();

	const articleTitle = document.getElementById("#title").value;

	const articleAuthor = document.getElementById("author").value;

	const articleContent = document.getElementById("content").value;

	if (!articleTitle || !articleAuthor || !articleContent) {
		alert("Please fill in all fields");
		return;
	}

	const articleDiv = document.getElementById("articles");

	articleDiv.innerHTML += `
        <article>
            <h2>${articleTitle}</h2>
            <p>Author: ${articleAuthor}</p>
            <p>${articleContent}</p>
        </article>
    `;
}
