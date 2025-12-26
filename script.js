document.addEventListener("DOMContentLoaded", () => {
  const words = [
    "fix it",
    "embrace reality",
    "no install",
    "persistence",
    "windows keep it nigga",
    "nf > eminem > jcole"
  ];

  const bg = document.querySelector(".floating-bg");

  setInterval(() => {
    const span = document.createElement("span");
    span.textContent = words[Math.floor(Math.random() * words.length)];
    span.style.left = Math.random() * 90 + "%";

    span.addEventListener("click", () => {
      span.style.transform = "scale(2)";
      span.style.opacity = "0";
      setTimeout(() => span.remove(), 200);
    });

    bg.appendChild(span);
    setTimeout(() => span.remove(), 7000);
  }, 450);
});

