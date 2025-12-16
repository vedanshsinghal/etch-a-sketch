const container=document.querySelector("#container")

function color(e){
    const r=Math.floor(Math.random()*256)
    const g=Math.floor(Math.random()*256)
    const b=Math.floor(Math.random()*256)
    e.target.style.backgroundColor=`rgb(${r},${g},${b})`
}
function createGrid(size){
    container.innerHTML=""
    const squareSize=100/size // percentage mei size
    for (let i=0; i<size**2; i++){
        const square=document.createElement("div")
        square.style.width=`${squareSize}%`
        square.style.height=`${squareSize}%`
        square.classList.add("square")
        square.addEventListener("mouseover",color)
        container.appendChild(square)
    }
}


const size=document.querySelector("#grid_size")
size.addEventListener("click",()=>newSize())
let sizeGlobal=16

function newSize(){
    let size=prompt("ENTER SIZE")
    sizeGlobal=size
    createGrid(size)
}

const reset=document.querySelector("#reset")
reset.addEventListener("click",()=>{
    container.innerHTML=""
    createGrid(sizeGlobal)
})
createGrid(16)