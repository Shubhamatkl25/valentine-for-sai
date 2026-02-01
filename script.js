const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const subtitle = document.getElementById("subtitle");

const noMessages = [
  "No",
  "Are you sure? 😳",
  "Really sure? 🥺",
  "Think again… 💭",
  "Sai please… 💗",
  "You’re breaking my heart 😭",
  "Okay… last chance 😤",
  "No is not an option now 😈"
];

let noClicks = 0;
let yesScale = 1;

// Move No button but keep it on screen
function moveNoButton() {
  const btnRect = noBtn.getBoundingClientRect();
  const padding = 20;

  const maxX = window.innerWidth - btnRect.width - padding;
  const maxY = window.innerHeight - btnRect.height - padding;

  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  noBtn.style.position = "fixed";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

function handleNoClick() {
  noClicks++;

  // Change No text
  const idx = Math.min(noClicks, noMessages.length - 1);
  noBtn.textContent = noMessages[idx];

  // Grow Yes button
  yesScale = Math.min(yesScale + 0.18, 2.25);
  yesBtn.style.transform = `scale(${yesScale})`;

  // Subtitle nudges
  if (noClicks === 2) subtitle.textContent = "It’s getting difficult to say no 😄";
  if (noClicks === 4) subtitle.textContent = "Why are you still chasing this button? 😅";
  if (noClicks >= 6) subtitle.textContent = "Okay okay… you win 😤";

  // START dodging after 3 clicks
  if (noClicks >= 3) {
    // 70% chance to move, 30% chance to stay
    if (Math.random() < 0.7) {
      moveNoButton();
    }
  }
}

function handleYesClick() {
  yesBtn.style.transform = `scale(${Math.min(yesScale + 0.12, 2.4)})`;
  setTimeout(() => {
    window.location.href = "yes.html";
  }, 180);
}

noBtn.addEventListener("click", handleNoClick);
yesBtn.addEventListener("click", handleYesClick);
