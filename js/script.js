const header = document.getElementById("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 100){
        header.classList.add("sticky");
    }else{
        header.classList.remove("sticky");
    }

});

    //product js
    const mainImage = document.getElementById("mainProductImage");
const thumbnails = document.querySelectorAll(".thumbnail img");

const imageArray = [];

thumbnails.forEach((img)=>{
    imageArray.push(img.src);
});

let currentIndex = 0;

function updateImage(index){

    mainImage.src = imageArray[index];

    document.querySelectorAll(".thumbnail").forEach((item)=>{
        item.classList.remove("active");
    });

    document.querySelectorAll(".thumbnail")[index]
    .classList.add("active");
}

document.querySelector(".next_btn")
.addEventListener("click",()=>{

    currentIndex++;

    if(currentIndex >= imageArray.length){
        currentIndex = 0;
    }

    updateImage(currentIndex);
});

document.querySelector(".prev_btn")
.addEventListener("click",()=>{

    currentIndex--;

    if(currentIndex < 0){
        currentIndex = imageArray.length - 1;
    }

    updateImage(currentIndex);
});

document.querySelectorAll(".thumbnail")
.forEach((thumb,index)=>{

    thumb.addEventListener("click",()=>{

        currentIndex = index;

        updateImage(currentIndex);
    });

});








const slider = document.getElementById("industrySlider");
const nextBtn = document.getElementById("nextBtn");
const prevBtn = document.getElementById("prevBtn");

nextBtn.addEventListener("click", () => {
    slider.scrollBy({
        left: 390,
        behavior: "smooth"
    });
});

prevBtn.addEventListener("click", () => {
    slider.scrollBy({
        left: -390,
        behavior: "smooth"
    });
});