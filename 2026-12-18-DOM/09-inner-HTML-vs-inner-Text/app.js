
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
    // const newP = document.createElement('p') // create element p
    // newP.innerText = status // add content to p element
    // statusDiv.appendChild(newP) // attach to DOM

    statusDiv.innerHTML = `${status}`
    // statusDiv.innerText = `${status}`
}
