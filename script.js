const openButton = document.getElementById("openLetter");
const cover = document.getElementById("cover");
const letter = document.getElementById("letter");
const backButton = document.getElementById("backToTop");
const heartsLayer = document.querySelector(".floating-hearts");

openButton.addEventListener("click", () => {
  cover.classList.add("hidden");
  letter.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
  for (let i = 0; i < 18; i++) setTimeout(makeHeart, i * 180);
});

backButton.addEventListener("click", () => {
  letter.classList.add("hidden");
  cover.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
});

function makeHeart() {
  const heart = document.createElement("span");
  heart.className = "float-heart";
  heart.textContent = Math.random() > .5 ? "♥" : "♡";
  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = (13 + Math.random() * 20) + "px";
  heart.style.animationDuration = (4 + Math.random() * 3) + "s";
  heartsLayer.appendChild(heart);
  setTimeout(() => heart.remove(), 7500);
}