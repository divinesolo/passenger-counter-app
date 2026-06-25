let countEL = document.querySelector("#count")
let entriesFn = document.querySelector("#entries-fn")
let clearBtn = document.querySelector("#clear-btn")
let count = 0
let incrementTwo = document.querySelector("#increment-two")
let incrementThree = document.querySelector("#increment-three")
let incrementFour = document.querySelector("#increment-four")
let incrementFive = document.querySelector("#increment-five")
let decrementTwo = document.querySelector("#decrement-two")
let decrementThree = document.querySelector("#decrement-three")
let decrementFour = document.querySelector("#decrement-four")
let decrementFive = document.querySelector("#decrement-five")

function increment(){
    count = Math.min(100, count += 1)
    countEL.textContent = count
}

function incrementPlusTwo(){
    count = Math.min(100, count += 2)
    countEL.textContent = count
}

function incrementPlusThree(){
    count = Math.min(100, count += 3)
    countEL.textContent = count
}

function incrementPlusFour(){
    count = Math.min(100, count += 4)
    countEL.textContent = count
}

function incrementPlusFive(){
    count = Math.min(100, count += 5)
    countEL.textContent = count
}

function decrement(){
    count = Math.max(0, count -= 1)
    countEL.textContent = count
}

function decrementMinusTwo(){
    count = Math.max(0, count -= 2)
    countEL.textContent = count
}

function decrementMinusThree(){
    count = Math.max(0, count -= 3)
    countEL.textContent = count
}

function decrementMinusFour(){
    count = Math.max(0, count -= 4)
    countEL.textContent = count
}

function decrementMinusFive(){
    count = Math.max(0, count -= 5)
    countEL.textContent = count
}

function save(){
    let save = entriesFn.textContent + count + " - "
    entriesFn.textContent = save 
}
 
function clearAll(){
    countEL.textContent = 0
    count = 0
    entriesFn.textContent = "Previous Entries: "
}