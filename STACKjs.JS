let stackSize = 4;

let numArray = []
let counter = 0;

const stackBody = document.getElementById('stackBody')

function push() {
    if (counter < 4) {

        const ele = document.getElementById('num')
        let num = ele.value
        numArray.push(num)
        console.log(numArray)
        counter++;

        stackBody.innerHTML = ""
        for (let i = 0; i < numArray.length; i++) {
            const divEle = document.createElement('div')
            divEle.innerText = numArray[i]
            divEle.classList.add('ele')
            stackBody.appendChild(divEle)

        }
    }
    else{
        alert("Stack is full")
    }
}
function pop() {
    if(counter > 0)
    {
        const ele = document.getElementById('num')
        let num = ele.value
        numArray.pop()
        console.log(numArray)
        counter--;
        stackBody.innerHTML = ""
        for (let i = 0; i < numArray.length; i++) {
            const divEle = document.createElement('div')
            divEle.innerText = numArray[i]
            divEle.classList.add('ele')
            stackBody.appendChild(divEle)
    
        }

    }

    else{
        alert("Stack is Empty")
    }
}
function Top() {
    alert("Top element is " + numArray[numArray.length - 1])
}
function reset() {
    numArray.length = 0
    stackBody.innerHTML = ""
}