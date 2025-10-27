const generateBtn=document.getElementById("generate-btn");
const paletteContainer=document.querySelector(".palette-container");



generateBtn.addEventListener("click", generatePalette)

paletteContainer.addEventListener("click",function(e){
    if(e.target.classList.contains("copy-btn"))
    {
        const hexCode=e.target.previousElementSibling.textContent;

        navigator.clipboard
        .writeText(hexCode)
        .then(()=>showCopySuccess(e.target))
        .catch((err)=>console.log(err))
    }
    else if(e.target.classList.contains("color"))
    {
        const hexCode=e.target.nextElementSibling.querySelector(".color-hex").textContent;
        navigator.clipboard
        .writeText(hexCode)
        .then(()=>showCopySuccess(e.target.nextElementSibling.querySelector(".copy-btn")))
        .catch((err)=>console.log(err))
    }
});


function generatePalette(){
    const colors=[];
    for(let i=0;i<5;i++){
        colors.push(generateRandomColor());
}

    updateColor(colors);
}
function generateRandomColor()
{
    const letters="0123456789ABCDEF";
    let randomColor="#";
    for(let i=0;i<6;i++)
    {
        randomColor+=letters[Math.floor(Math.random()*16)]
    }
    return randomColor;
}

function updateColor(colors)
{
    const colorBoxes=document.querySelectorAll(".color-box");
    colorBoxes.forEach((box,index)=>{
        const color=colors[index];
        const colorDiv=box.querySelector(".color")
        const hexDiv=box.querySelector(".color-hex")
        colorDiv.style.backgroundColor=color;
        hexDiv.textContent=color;
    });
    /* 
    here, colorBoxes stores all the boxes info as an array and then via for each loop we acess each and use the same index for the color hex code and then acc update the values
     */
}

function showCopySuccess(element){
    element.classList.remove("far","fa-copy");
    element.classList.add("fas","fa-check");
    element.style.color="green";
    setTimeout(()=>{
        element.classList.remove("fas","fa-check");
        element.classList.add("far","fa-copy");
        element.style.color="black";
    },1000)
}



generatePalette()//to get new palette after refresh
