function addUser() {
    const firstName = prompt('enter first name')
    const lastName = prompt('enter last name')
    const email = prompt('enter email')

    const usersTable = document.getElementById('users-table')

    usersTable.innerHTML += `
        <tr>
            <td>${firstName}</td>
            <td>${lastName}</td>
            <td>${email}</td>
        </tr>
    `

}