const slides = document.querySelectorAll(".slide");
const prev = document.getElementById("prev");
const next = document.getElementById("next");
let current = 0;

function showSlide(index) {
  slides[current].classList.remove("active");
  current = (index + slides.length) % slides.length;
  slides[current].classList.add("active");
}

prev.addEventListener("click", function () {
  showSlide(current - 1);
});

next.addEventListener("click", function () {
  showSlide(current + 1);
});