let selectedPet = null;
let happiness = 100;
let hunger = 100;
let energy = 100;
let blinkTimeout;
let isSleepy = false;

document.querySelectorAll(".menu-pet-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedPet = btn.dataset.pet;
    document.getElementById("pickBtn").style.display = "block";
  });
});

document.getElementById("pickBtn").addEventListener("click", () => {
  if (selectedPet) {
    document.getElementById("menu").style.display = "none";
    document.getElementById("game").style.display = "block";
    document.getElementById("petImage").src = `${selectedPet}.png`;
    updateBars();
    updateSpeechBubble();
    startBlinking();
    decreaseStats();
  }
});

document.getElementById("feedBtn").addEventListener("click", () => {
  hunger = Math.min(100, hunger + 20);
  updateBars();
  updateSpeechBubble();
});

document.getElementById("playBtn").addEventListener("click", () => {
  happiness = Math.min(100, happiness + 20);
  updateBars();
  updateSpeechBubble();
});

document.getElementById("sleepBtn").addEventListener("click", () => {
  energy = 100;
  isSleepy = false;
  document.getElementById("petImage").src = `${selectedPet}.png`;
  updateBars();
  updateSpeechBubble();
});

function updateBars() {
  document.getElementById("happinessBar").style.width = happiness + "%";
  document.getElementById("hungerBar").style.width = hunger + "%";
  document.getElementById("energyBar").style.width = energy + "%";
}

function updateSpeechBubble() {
  if (energy <= 30) {
    isSleepy = true;
    document.getElementById("petImage").src = `${selectedPet}_blink.png`;
    document.getElementById("speechBubble").src = `bubble_sleepy.png`;
  } else if (hunger <= 30) {
    document.getElementById("speechBubble").src = `bubble_hunger.png`;
  } else if (happiness <= 30) {
    document.getElementById("speechBubble").src = `bubble_happiness.png`;
  } else {
    document.getElementById("speechBubble").src = `bubble_neutral.png`;
  }
}

function startBlinking() {
  function blinkOnce() {
    if (!isSleepy) {
      document.getElementById("petImage").src = `${selectedPet}_blink.png`;
      setTimeout(() => {
        document.getElementById("petImage").src = `${selectedPet}.png`;
      }, 300);
    }
    scheduleNextBlink();
  }
  function scheduleNextBlink() {
    clearTimeout(blinkTimeout);
    blinkTimeout = setTimeout(
      blinkOnce,
      Math.random() * (30000 - 15000) + 15000
    );
  }
  scheduleNextBlink();
}

function decreaseStats() {
  setInterval(() => {
    happiness = Math.max(0, happiness - 1);
    hunger = Math.max(0, hunger - 1);
    energy = Math.max(0, energy - 1);
    updateBars();
    updateSpeechBubble();
  }, 2000);
}

