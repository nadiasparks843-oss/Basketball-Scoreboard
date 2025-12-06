// let scoreHome=0;
// let scoreGuest=0
let scoreHome = document.getElementById("homeScore")
console.log(scoreHome)

let scoreGuest= document.getElementById("guestScore")
console.log(scoreGuest)

let hPoint=0
console.log(hPoint)

function add1ph(){
    hPoint+=1
    console.log(hPoint)
    scoreHome.textContent=hPoint
}


function add2ph(){
    hPoint+=2
    console.log(hPoint)
    scoreHome.textContent=hPoint
}


function add3ph(){
    hPoint+=3
    console.log(hPoint)
    scoreHome.textContent=hPoint
}



let  gPoint=0

function add1pg(){
    gPoint+=1
    console.log(gPoint)
    scoreGuest.textContent=gPoint
}


function add2pg(){
    gPoint+=2
    console.log(gPoint)
    scoreGuest.textContent=gPoint
}


function add3pg(){
    gPoint+=3
    console.log(gPoint)
    scoreGuest.textContent=gPoint
}