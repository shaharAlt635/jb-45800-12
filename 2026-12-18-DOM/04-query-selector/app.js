
function paintSpanRed() {
    // const mySpan = document.body.children[0].children[1].children[0].children[2].children[0]
    // console.log(mySpan)
    // mySpan.style = "color: red;"

    // querySelector finds the 1st matching element
    const mySpan = document.querySelector('span')
    console.log(mySpan)

    // querySelectorAll finds all matching elements
    // const allMySpans = document.querySelectorAll('span')
    // console.log(allMySpans)
    // allMySpans[2].style = 'color: red;'

    // const specificSpan = document.querySelector('body > div > div > p > span')
    // console.log(specificSpan)
    // specificSpan.style = 'color: red;'

    const specificSpan = document.querySelector('#animi')
    console.log(specificSpan)
    specificSpan.style = 'color: red;'

}
