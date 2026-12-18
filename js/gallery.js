const images = [...document.querySelectorAll("[data-zoom]")];
const viewer = document.createElement("dialog");
viewer.setAttribute("aria-label", "Image viewer");
viewer.innerHTML = `
  <div>
    <button type="button" class="magnify">Zoom in</button>
    <button type="button" class="close" autofocus>Close</button>
  </div>
  <div class="canvas" tabindex="0" role="region" aria-label="Image detail"><img alt=""></div>
  <div>
    <button type="button" class="previous">Previous</button>
    <p aria-live="polite"></p>
    <button type="button" class="next-image">Next</button>
  </div>`;
document.body.append(viewer);

const canvas = viewer.querySelector(".canvas");
const picture = canvas.querySelector("img");
const magnify = viewer.querySelector(".magnify");
let current;
let opener;

function setZoom(expanded) {
  const width = picture.width;
  canvas.classList.toggle("expanded", expanded);
  picture.style.width = expanded ? Math.max(width * 2, picture.naturalWidth) + "px" : "";
  canvas.scrollTo(0, 0);
  magnify.textContent = expanded ? "Zoom out" : "Zoom in";
}

function showImage(index) {
  current = (index + images.length) % images.length;
  const link = images[current];
  setZoom(false);
  picture.src = link.href;
  const image = link.querySelector("img");
  picture.alt = image.alt;
  picture.className = image.className;
  viewer.querySelector("p").textContent = current + 1 + " of " + images.length;
}

for (const [index, link] of images.entries()) {
  link.addEventListener("click", (event) => {
    if (!viewer.showModal || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    opener = link;
    showImage(index);
    viewer.showModal();
  });
}

viewer.querySelector(".close").onclick = () => viewer.close();
canvas.onclick = (event) => {
  if (event.target === canvas) viewer.close();
};
viewer.querySelector(".previous").onclick = () => showImage(current - 1);
viewer.querySelector(".next-image").onclick = () => showImage(current + 1);
magnify.onclick = () => setZoom(!canvas.classList.contains("expanded"));
picture.onclick = (event) => {
  const box = picture.getBoundingClientRect();
  const x = (event.clientX - box.left) / box.width;
  const y = (event.clientY - box.top) / box.height;
  magnify.click();
  canvas.scrollTo(x * picture.width - canvas.clientWidth / 2, y * picture.height - canvas.clientHeight / 2);
};
viewer.addEventListener("keydown", (event) => {
  if (event.target === canvas && canvas.classList.contains("expanded")) return;
  if (event.key === "ArrowLeft") showImage(current - 1);
  if (event.key === "ArrowRight") showImage(current + 1);
});
viewer.addEventListener("close", () => opener.focus({ preventScroll: true }));
