
function manipulateCSS() {
    
    const specificSpan = document.getElementById('animi')
    // specificSpan.style = 'color: red;'
    specificSpan.classList.add('red')
    specificSpan.classList.add('italic')
    specificSpan.classList.remove('underline')


}


function manipulateHTML() {
    const status = prompt('enter status')
    const statusDiv = document.getElementById('status')
    const newP = document.createElement('p')
    newP.innerText = status
    statusDiv.appendChild(newP)
}
