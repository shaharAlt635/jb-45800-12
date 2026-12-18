function addArticle(event) {
    event.preventDefault()

    const reporterName = document.getElementById('reporter-name').value
    const category = document.getElementById('category').value
    const article = document.getElementById('article').value

    const articlesTable = document.getElementById('articles-table')

    articlesTable.innerHTML += `
        <tr>
            <td>${reporterName}</td>
            <td>${category}</td>
            <td>${article}</td>
        </tr>
    `

    document.getElementById('new-article-form').reset()

}