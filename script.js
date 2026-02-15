document.addEventListener("DOMContentLoaded", () => {
  const flowerContainer = document.getElementById("flower-container");
  const revealBtn = document.getElementById("reveal-btn");

  const heart = document.getElementById("heart");

  // Button interaction
  if (revealBtn) {
    revealBtn.addEventListener("click", (e) => {
      // Optional: Add burst before navigating?
      // For now, let's just let it navigate.
      createBurst();
    });
  }

  // Heart interaction
  if (heart) {
    heart.addEventListener("click", () => {
      createBurst();
    });
  }

  // Falling flowers logic
  function createFlower() {
    const flower = document.createElement("div");
    flower.classList.add("flower");
    flower.innerHTML = Math.random() > 0.5 ? "🌸" : "🌹";
    flower.style.left = Math.random() * 100 + "vw";
    flower.style.animationDuration = Math.random() * 3 + 2 + "s";
    flower.style.fontSize = Math.random() * 10 + 20 + "px";

    flowerContainer.appendChild(flower);

    // Remove element after animation ends
    setTimeout(() => {
      flower.remove();
    }, 5000);
  }

  // Create flowers continuously
  setInterval(createFlower, 300);

  // Burst effect logic
  function createBurst() {
    for (let i = 0; i < 30; i++) {
      createFlower();
    }
  }
});
