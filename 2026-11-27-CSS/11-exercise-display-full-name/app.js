// prompt the user for first name and last name
// and display the full name
firstName = prompt('enter your first name')
lastName = prompt('enter your last name')

// string concatenation:
greeting = 'hello ' + firstName + ' ' + lastName + '. Have a nice day'

// string interpolation:
greeting = `hello ${firstName} ${lastName}. have a nice day`

// we will always prefer to use string interpolation over string concatenation

alert(greeting)