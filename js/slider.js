// =========================================================
// Issue #11: Campus gallery slider  [Medium]
// Card on the page: "Campus Gallery"
// Edit ONLY this file. Do not change index.html or style.css.
// =========================================================
//
// Elements you will use (already in index.html):
//   #slideImage                                  the image
//   #slideCaption                                the caption
//   #slideNumber                                 the text 1 / 3
//   #prevBtn, #nextBtn                           the buttons
//
// What to build:
//   1. Use the slides array already given below and a variable let current = 0.
//   2. Write a function showSlide() that sets #slideImage src and alt, #slideCaption text
//      and #slideNumber text (for example "2 / 3") from slides[current].
//   3. Next: add 1 to current. If it goes past the last slide, go back to 0. Then call
//      showSlide().
//   4. Prev: subtract 1. If it goes below 0, go to the last slide. Then call showSlide().
//   5. Auto play: move to the next slide every 3 seconds with setInterval.
//
// Concepts: arrays of objects, an index variable, functions, setInterval
// Bonus (optional): Pause the auto play when the mouse is over the image (mouseenter / mouseleave).
// =========================================================

const slides = [
  { src: "assets/slide-1.svg", caption: "Main Building" },
  { src: "assets/slide-2.svg", caption: "Central Library" },
  { src: "assets/slide-3.svg", caption: "Sports Ground" },
];

// Write your code below this line
// So what I understand is , when I click on Next , That button is not working as well as PREV

// 1st we have to access the btns
const prevBtn = document.querySelector("#prevBtn")
const nextBtn = document.querySelector("#nextBtn")

// 2nd take var for traverse to slide array
let curr = 0;

// 3rd make function for get the value of slides img , alt , caption and number

function showSlide(){
  const slideImage = document.getElementById("slideImage");
  const slideAlt = document.getElementById("slideCaption");
  const slideNum = document.querySelector("#slideNumber");

  slideImage.src = slides[curr].src;
  slideImage.alt = slides[curr].caption
  slideAlt.textContent = slides[curr].caption
  slideNum.textContent = `${curr+1} / ${slides.length}`
}

// 4th lets fix the next button , for it when we tap it , img-alt-caption and number should be change

nextBtn.addEventListener("click" , () => {
  curr = curr + 1

  if(curr >= slides.length){
    curr = 0;
  }

  showSlide()
})

// 5th same as for prev btn but everything will be opposite

prevBtn.addEventListener("click" , () => {
  curr = curr - 1

  if(curr < 0){
    curr = slides.length - 1;
  }
  showSlide()
})

//6th lets move it to make autoplay

setInterval (()=>{
  curr++;
  if (curr>=slides.length){
    curr = 0
  }
  showSlide()
},3000)

