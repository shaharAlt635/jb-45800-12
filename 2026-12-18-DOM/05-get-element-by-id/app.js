
function paintSpanRed() {
    
    // instead of this:
    // const specificSpan = document.querySelector('#animi')
    // console.log(specificSpan)
    // specificSpan.style = 'color: red;'

    // i can use document.getElementById()
    const specificSpan = document.getElementById('animi')
    console.log(specificSpan)
    specificSpan.style = 'color: red;'


}
