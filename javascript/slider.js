const slides = document.getElementById("slides");

const slideItems = document.querySelectorAll(".slide");

const nextBtn = document.querySelector(".next");

const prevBtn = document.querySelector(".prev");

let index = 1;

let slideWidth = slideItems[0].clientWidth;

/* START POSITION */

slides.style.transform =
`translateX(-${slideWidth * index}px)`;

/* NEXT */

function moveNext(){

    index++;

    slides.style.transition =
    "transform 0.5s ease-in-out";

    slides.style.transform =
    `translateX(-${slideWidth * index}px)`;
}

/* PREV */

function movePrev(){

    index--;

    slides.style.transition =
    "transform 0.5s ease-in-out";

    slides.style.transform =
    `translateX(-${slideWidth * index}px)`;
}

/* BUTTONS */

nextBtn.addEventListener("click", ()=>{

    moveNext();
});

prevBtn.addEventListener("click", ()=>{

    movePrev();
});

/* INFINITE LOOP */

slides.addEventListener("transitionend", ()=>{

    /* LAST CLONE */

    if(index === slideItems.length - 1){

        slides.style.transition = "none";

        index = 1;

        slides.style.transform =
        `translateX(-${slideWidth * index}px)`;
    }

    /* FIRST CLONE */

    if(index === 0){

        slides.style.transition = "none";

        index = slideItems.length - 2;

        slides.style.transform =
        `translateX(-${slideWidth * index}px)`;
    }
});

/* AUTO SLIDE */

let autoSlide = setInterval(()=>{

    moveNext();

},3000);

/* STOP ON HOVER */

const slider = document.querySelector(".slider");

slider.addEventListener("mouseenter", ()=>{

    clearInterval(autoSlide);
});

slider.addEventListener("mouseleave", ()=>{

    autoSlide = setInterval(()=>{

        moveNext();

    },3000);
});

/* RESPONSIVE */

window.addEventListener("resize", ()=>{

    slideWidth = slideItems[0].clientWidth;

    slides.style.transition = "none";

    slides.style.transform =
    `translateX(-${slideWidth * index}px)`;
});


//scroll bar update or update button

const sliders = document.querySelectorAll(".inside-main-image");

sliders.forEach((sliderBox) => {

    const slider = sliderBox.querySelector(".unordered-list-content");
    const nextBtn = sliderBox.querySelector(".next-1");
    const prevBtn = sliderBox.querySelector(".prev-1");
    const thumb = sliderBox.querySelector(".custom-thumb"); // optional

    const scrollAmount = 800;

    // =============================
    // BUTTON SCROLL
    // =============================
    nextBtn.onclick = () => {
        slider.scrollBy({ left: scrollAmount, behavior: "smooth" });
    };

    prevBtn.onclick = () => {
        slider.scrollBy({ left: -scrollAmount, behavior: "smooth" });
    };

    // =============================
    // UPDATE SCROLLBAR
    // =============================
    function updateScrollbar() {
        if (!thumb) return; // safety check

        const scrollWidth = slider.scrollWidth;
        const visibleWidth = slider.clientWidth;
        const scrollLeft = slider.scrollLeft;

        const thumbWidth = (visibleWidth / scrollWidth) * visibleWidth;
        thumb.style.width = thumbWidth + "px";

        const maxScroll = scrollWidth - visibleWidth;
        const maxThumbMove = visibleWidth - thumbWidth;

        const move = (scrollLeft / maxScroll) * maxThumbMove;
        thumb.style.left = move + "px";
    }

    // =============================
    // BUTTON STATES
    // =============================
    function updateButtons() {
        const maxScroll = slider.scrollWidth - slider.clientWidth;
        const current = slider.scrollLeft;

        if (current <= 0) {
            prevBtn.classList.add("disabled");
            prevBtn.classList.remove("active");

            nextBtn.classList.add("active");
            nextBtn.classList.remove("disabled");
        }
        else if (current >= maxScroll - 2) {
            nextBtn.classList.add("disabled");
            nextBtn.classList.remove("active");

            prevBtn.classList.add("active");
            prevBtn.classList.remove("disabled");
        }
        else {
            prevBtn.classList.add("active");
            prevBtn.classList.remove("disabled");

            nextBtn.classList.add("active");
            nextBtn.classList.remove("disabled");
        }
    }

    // =============================
    // EVENTS
    // =============================
    slider.addEventListener("scroll", () => {
        updateScrollbar();
        updateButtons();
    });

    window.addEventListener("resize", updateScrollbar);

    // =============================
    // DRAG SCROLLBAR
    // =============================
    if (thumb) {
        let isDragging = false;

        thumb.addEventListener("mousedown", () => {
            isDragging = true;
        });

        document.addEventListener("mouseup", () => {
            isDragging = false;
        });

        document.addEventListener("mousemove", (e) => {
            if (!isDragging) return;

            const rect = slider.getBoundingClientRect();
            const x = e.clientX - rect.left;

            const scrollWidth = slider.scrollWidth;
            const visibleWidth = slider.clientWidth;

            const newScroll = (x / visibleWidth) * scrollWidth;
            slider.scrollLeft = newScroll;
        });
    }

    // =============================
    // INITIAL CALL
    // =============================
    updateScrollbar();
    updateButtons();
});

function changeProduct(el){

    const card = el.closest(".product-card");

    const mainImg = card.querySelector(".main-image img");
    const name = card.querySelector(".product-name");
    const price = card.querySelector(".current");
    const mrp = card.querySelector(".mrp");

    // remove active from all
    card.querySelectorAll(".thumbs img").forEach(img=>{
        img.classList.remove("active");
    });

    // add active
    el.classList.add("active");

    // update data
    mainImg.src = el.src;
    name.textContent = el.dataset.name;
    price.textContent = el.dataset.price;
    mrp.textContent = el.dataset.mrp;
}


//language change at the bottom
const languageBtn =
document.getElementById("languageBtn");

const dropdownMenu =
document.getElementById("dropdownMenu");

const selectedLanguage =
document.getElementById("selectedLanguage");

const options =
document.querySelectorAll(".lang-option");


languageBtn.addEventListener("click",(e)=>{

    e.stopPropagation();

    dropdownMenu.classList.toggle("show");
});


languageBtn.addEventListener("mouseenter",()=>{

    dropdownMenu.classList.add("show");
});

dropdownMenu.addEventListener("mouseenter",()=>{

    dropdownMenu.classList.add("show");
});


document.addEventListener("mousemove",(e)=>{

    const wrapper =
    document.querySelector(".language-wrapper");

    if(!wrapper.contains(e.target)){

        dropdownMenu.classList.remove("show");
    }
});


options.forEach(option=>{

    option.addEventListener("click",()=>{

        options.forEach(item=>{

            item.classList.remove("active");
        });

        option.classList.add("active");

        const langText =
        option.querySelector(".lang-name").textContent;

        selectedLanguage.textContent =
        langText;
    });

});
//code for language section
/*
const options = document.querySelectorAll(".lang-option");

const selectedLanguage =
document.getElementById("selectedLanguage");

options.forEach(option => {

    option.addEventListener("click", () => {

        // REMOVE ACTIVE
        options.forEach(item => {
            item.classList.remove("active");
        });

        // ADD ACTIVE
        option.classList.add("active");

        // CHANGE TOP TEXT
        const langText =
        option.querySelector(".lang-name").innerText;

        selectedLanguage.innerText =
        langText.split("-")[0].trim();
    });

});*/
