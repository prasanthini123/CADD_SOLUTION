 // navbar
 const menuToggle=document.querySelector(".menu-toggle");
 const sideNav=document.querySelector(".side-nav");
 
 // toggle on menu button click
 menuToggle.addEventListener("click",()=>{
   sideNav.classList.toggle("active");
 });
 
 // close side nav when clicking a link
 document.querySelectorAll(".side-nav a").forEach(link=>{
   link.addEventListener("click", ()=>{
     sideNav.classList.remove("active");
   });
 });
 
 // Preloader logic
 window.addEventListener("load", function() {
  let preloader = document.getElementById("preloader");
  let loaderImg = document.querySelector(".loader img");
  loaderImg.addEventListener("animationend", () => {
    preloader.style.opacity = "0";
    setTimeout(() => {
      preloader.style.display = "none";
      document.body.style.overflow = "auto";
    }, 200);
  });
 });


//  project 


const slides = document.querySelector('.slides');
const slideItems = document.querySelectorAll('.project-card');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');
let currentIndex = 0;

const cardsPerView = 3;
const totalSlides = Math.ceil(slideItems.length / cardsPerView);

function updateSlidePosition() {
slides.style.transform = `translateX(-${currentIndex * 100}%)`;
}
function nextSlide() {
currentIndex = (currentIndex + 1) % totalSlides;
updateSlidePosition();
}
function prevSlide() {
currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
updateSlidePosition();
}
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);
setInterval(nextSlide, 4000);

// Lightbox
const lightbox = document.getElementById('lightbox');
const lightboxImg = lightbox.querySelector('img');
document.querySelectorAll('.project-image').forEach(imgDiv => {
imgDiv.addEventListener('click', () => {
  const imgSrc = imgDiv.getAttribute('data-img');
  lightboxImg.src = imgSrc;
  lightbox.style.display = 'flex';
});
});
lightbox.addEventListener('click', () => {
lightbox.style.display = 'none';
});
