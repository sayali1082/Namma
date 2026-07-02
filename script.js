let menu = document.querySelector(".menu");
let menupage = document.querySelector(".menupage");

let flag = false;
menu.addEventListener("click", ()=>{
    if(flag == false){  
        menupage.style.transform = "rotate(25deg)";
        menupage.style.top = "-100%";
       
        menupage.style.transformOrigin = "top left";
        menu.innerText = "Close";
        flag = true;
    }
    else{
        menupage.style.top = "-200%";
        menu.innerText = "Open";
        menupage.style.transform = "rotate(0deg)";
        flag = false;
    }
})

let page3= document.querySelector(".page3-content");