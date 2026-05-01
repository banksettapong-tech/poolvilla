const grid = document.querySelector("#villaGrid");
const viewButtons = document.querySelectorAll("[data-view]");
const hearts = document.querySelectorAll(".heart");
const photoWraps = document.querySelectorAll(".photo-wrap");

viewButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const view = button.dataset.view;

    viewButtons.forEach((item) => item.classList.toggle("active", item === button));
    grid.classList.toggle("list-view", view === "list");
  });
});

hearts.forEach((heart) => {
  heart.addEventListener("click", () => {
    heart.classList.toggle("saved");
  });
});

photoWraps.forEach((wrap) => {
  const image = wrap.querySelector("img");
  const previousButton = wrap.querySelector(".prev");
  const nextButton = wrap.querySelector(".next");
  const images = [
    wrap.getAttribute("data-img-1"),
    wrap.getAttribute("data-img-2"),
    wrap.getAttribute("data-img-3"),
    wrap.getAttribute("data-img-4"),
    wrap.getAttribute("data-img-5"),
  ].filter(Boolean);

  if (images.length === 0) {
    images.push(image.src);
  }

  let currentIndex = 0;
  const dots = document.createElement("div");
  dots.className = "photo-dots";

  const setImage = (index) => {
    currentIndex = (index + images.length) % images.length;
    image.src = images[currentIndex];
    dots.querySelectorAll("button").forEach((dot, dotIndex) => {
      dot.classList.toggle("active", dotIndex === currentIndex);
    });
  };

  images.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `ดูรูปที่ ${index + 1}`);
    dot.addEventListener("click", () => setImage(index));
    dots.append(dot);
  });

  wrap.append(dots);
  setImage(0);

  previousButton?.addEventListener("click", () => setImage(currentIndex - 1));
  nextButton?.addEventListener("click", () => setImage(currentIndex + 1));
});
