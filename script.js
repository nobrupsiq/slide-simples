const btnNext = document.getElementById("nextSlide");
const btnPrev = document.getElementById("prevSlide");
const slider = document.querySelector(".slider");
const content = document.querySelector(".content");

const { width: slideWidth } = window.getComputedStyle(slider);
const { width: contentWidth } = window.getComputedStyle(content);

let currentSlide = 0;

function setCurrentDot() {
  const dots = document.querySelectorAll(".dot");

  dots.forEach((dot) => {
    dot.classList.remove("current");
  });
  dots[currentSlide].classList.add("current");
}

const slideProps = {
  width: parseInt(slideWidth),
  scroll: 0,
};

function controlSlide({ target: { id } }) {
  const contentLength = content.children.length;
  switch (id) {
    case "nextSlide": {
      if (slideProps.scroll + slideProps.width < parseInt(contentWidth)) {
        slideProps.scroll += slideProps.width;
      }
      if (currentSlide < contentLength - 1) {
        currentSlide += 1;
        setCurrentDot();
      }
      return (slider.scrollLeft = slideProps.scroll);
    }

    case "prevSlide": {
      if (currentSlide > 0) {
        currentSlide -= 1;
        setCurrentDot();
      }
      slideProps.scroll =
        slideProps.scroll - slideProps.width < 0
          ? 0
          : slideProps.scroll - slideProps.width;
      return (slider.scrollLeft = slideProps.scroll);
    }
    default:
      break;
  }
}

btnNext.addEventListener("click", controlSlide);
btnPrev.addEventListener("click", controlSlide);

window.onload = () => {
  const contentLength = content.children.length;
  for (let i = 0; i < contentLength - 1; i++) {
    const newDot = slider.parentElement.querySelector(".dot").cloneNode();
    slider.parentElement.querySelector(".length-dots").appendChild(newDot);
  }
  setCurrentDot();
};
