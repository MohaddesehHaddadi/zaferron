const mobile_menu_hide=document.getElementById('mobile-menu-hide')
const humberger_menu_button=document.getElementById('humburger-menu')
const overlay=document.querySelector('.overlay')

humberger_menu_button.addEventListener("click",function () {
    document.body.style.overflow="hidden"
    mobile_menu_hide.style.right = "0"
    overlay.style.left = "0%"
})



overlay.addEventListener("click",function () {
    document.body.style.overflowY="auto"
    mobile_menu_hide.style.right = "-100%"
    overlay.style.left = "-100%"
})


const mySwiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    autoplay: {
        delay: 3500,
        disableOnInteraction: false
      },
    spaceBetween: 30,
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        dynamicBullets: true,
        clickable: true,
        type: "bullets",
        clickable: true,
        
      },
    breakpoints:{
        870:{
            slidesPerView: 2,

        },
        1280:{
            slidesPerView: 3,
        },
        1600:{
            slidesPerView: 4,
        }
    },
});

const mySwiper2 = new Swiper(".mySwiper2", {
    slidesPerView: 1,
    autoplay: {
        delay: 3500,
        disableOnInteraction: false
      },
    loop: true,
    pagination: {
        el: ".swiper-pagination",
        dynamicBullets: true,
        clickable: true,
        type: "bullets",
        clickable: true,
        
      },
    breakpoints:{
        870:{
            slidesPerView: 2,
        },
        1280:{
            slidesPerView: 3,
        },
        1600:{
            slidesPerView: 4,
        }
    },
});
const mySwiper3 = new Swiper(".mySwiper3", {
    slidesPerView: 1,
    loop: true,
    autoplay: {
        delay: 3500,
        disableOnInteraction: false
      },
    breakpoints:{
        640:{
            slidesPerView: 2,
        },
        1000:{
            slidesPerView:3,
        },
        1250:{
            slidesPerView: 4,
        },
        
    },
});

const mySwiper4 = new Swiper(".mySwiper4", {
    slidesPerView: 1,
    spaceBetween:20,
    loop:true,
    pagination: {
        el: ".swiper-pagination",
        dynamicBullets: true,
        clickable: true,
        type: "bullets",
        clickable: true,
        
      },
    breakpoints:{
        640:{
            slidesPerView: 2,
        },
        1000:{
            slidesPerView:3,
        },
        
    },

});



const mySearchIcon = document.querySelector('.mySearchIcon');
const formInput = document.querySelector('.formInput');
const inputField = document.getElementById('searchInput');

mySearchIcon.addEventListener('click', () => {
    if (window.innerWidth >= 1024) {
        mySearchIcon.classList.remove('hover:bg-white', 'border-[--second-color]');
        mySearchIcon.classList.add('border-[--main-color]');
        formInput.classList.remove('hidden');
        formInput.classList.add('block');

        setTimeout(() => {
            inputField.style.width = '178px';
            inputField.classList.add('px-3');
            inputField.focus();
        }, 0);
    }
});

document.addEventListener('click', function(event) {
    if (!mySearchIcon.contains(event.target)) {
        mySearchIcon.classList.add('hover:bg-white', 'border-[--second-color]');
        mySearchIcon.classList.remove('border-[--main-color]');
        inputField.classList.remove('px-3');
        inputField.style.width = '0'; 
        inputField.blur();

        setTimeout(() => {
            formInput.classList.remove('block');
            formInput.classList.add('hidden');
        }, 300); 
    }
});
const video = document.getElementById('my-video');
const playButton = document.getElementById('play-button');
const video_cover=document.getElementById('video-cover')

if(playButton){
    playButton.addEventListener('click', () => {
        playButton.classList.add('hidden');
        video_cover.classList.add('hidden')
        video.setAttribute('controls', '');
        video.play();
    });
}

video.addEventListener('ended', () => {
    playButton.classList.remove('hidden');
    video_cover.classList.remove('hidden')
    video.removeAttribute('controls');
});

video.addEventListener('ended', () => {
    video_cover.style.display = 'flex'; 
});

