function isLongEnough(password) {
    return password.length >= 6
}

function isContainingLowerCaseLetter(password) {
    // 'ABCDEFGh'.toUpperCase() -> 'ABCDEFGH'
    // 'ABCDEFGH'.toUpperCase() -> 'ABCDEFGH'
    return password !== password.toUpperCase()
}

function isContainingUpperCaseLetter(password) {
    // 'abcDefg'.toLowerCase() -> 'abcdefg'
    return password !== password.toLowerCase()
}

function isContainingCharOfFamily(password, familyOfChars) {
    let result = false
    for (const char of password) {
        if (familyOfChars.includes(char)) {
            result = true
            break
        }
    }
    return result
}

function isContainingSpecialChar(password) {
    return isContainingCharOfFamily(password, '!@#$%^&*()_+')
}

function isContainingDigit(password) {
    return isContainingCharOfFamily(password, '0123456789')
}

const password = prompt('enter a password')
const errors = []

if (!isLongEnough(password)) errors.push('password must be at least 6 chars long')
if (!isContainingLowerCaseLetter(password)) errors.push('password must contain a lower case letter')     
if (!isContainingUpperCaseLetter(password)) errors.push('password must contain an upper case letter')     
if (!isContainingSpecialChar(password)) errors.push('password must contain special char')
if (!isContainingDigit(password)) errors.push('password must contain a digit')

if (errors.length === 0) alert('excellent password')    
else alert(`bad password, errors are ${errors}`)

