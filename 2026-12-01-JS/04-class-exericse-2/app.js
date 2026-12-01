// get 4 inputs from the user: first name, last name, phone and email
// and display a nice business card

/*

Yoav Katz
yoav@gmail.com
055-555-5555

*/

firstName = prompt('enter your first name')
lastName = prompt('enter your last name')
email = prompt('enter your email')
phone = prompt('enter your phone')

card = `
${firstName} ${lastName}
${email}
${phone}
`

alert(card)