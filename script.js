const envelopeWrap = document.querySelector("#envelopeWrap");
const sealButton = document.querySelector("#sealButton");
const resetButton = document.querySelector("#resetButton");
const letter = document.querySelector("#letter");
const mailStage = document.querySelector(".mail-stage");

function openLetter() {
  envelopeWrap.classList.add("opened");
  mailStage.classList.add("opened");
  letter.setAttribute("aria-hidden", "false");
  createHearts();
}

function closeLetter() {
  envelopeWrap.classList.remove("opened");
  mailStage.classList.remove("opened");
  letter.setAttribute("aria-hidden", "true");
  sealButton.focus();
}

function createHearts() {
  const sealBox = sealButton.getBoundingClientRect();
  const originX = sealBox.left + sealBox.width / 2;
  const originY = sealBox.top + sealBox.height / 2;

  for (let index = 0; index < 14; index += 1) {
    const heart = document.createElement("span");
    const driftX = (Math.random() - 0.5) * 220;
    const driftY = -70 - Math.random() * 145;
    const size = 0.5 + Math.random() * 0.65;

    heart.className = "heart";
    heart.style.left = `${originX}px`;
    heart.style.top = `${originY}px`;
    heart.style.width = `${size}rem`;
    heart.style.height = `${size}rem`;
    heart.style.setProperty("--x", `${driftX}px`);
    heart.style.setProperty("--y", `${driftY}px`);
    heart.style.animationDelay = `${index * 28}ms`;

    document.body.appendChild(heart);
    heart.addEventListener("animationend", () => heart.remove());
  }
}

sealButton.addEventListener("click", openLetter);
resetButton.addEventListener("click", closeLetter);
