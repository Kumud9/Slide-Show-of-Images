const image= document.querySelectorAll('img');
const container = document.querySelector(".images");
const but= document.querySelector('button');

but.addEventListener("click",()=>{
     container.style.backgroundColor = "white";
let i = 0;
image[i].style.display = "block";
const id = setInterval(() => {
    image[i].style.display = "none";
    i++;
     

    if (i === image.length) {
          container.style.backgroundColor = "transparent";
        clearInterval(id);
        return
    }
       image[i].style.display = "block";

}, 1000);
})


