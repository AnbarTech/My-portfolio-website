const navLinks = document.getElementById("nav-links");
const menuBtn = document.getElementById("menu-btn");
const menuBtnIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", (e) => {
  navLinks.classList.toggle("open");

  const isOpen = navLinks.classList.contains("open");
  menuBtnIcon.setAttribute(
    "class",
    isOpen ? "ri-close-line" : "ri-menu-3-line"
  );
});

navLinks.addEventListener("click", (e) => {
  navLinks.classList.remove("open");
  menuBtnIcon.setAttribute("class", "ri-menu-3-line");
});

const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
};

// header container
ScrollReveal().reveal(".header__content h1", {
  ...scrollRevealOption,
});

ScrollReveal().reveal(".header__content .section__description", {
  ...scrollRevealOption,
  delay: 500,
});

ScrollReveal().reveal(".header__content .header__btn", {
  ...scrollRevealOption,
  delay: 1000,
});

// about container
ScrollReveal().reveal(".about__content .section__header", {
  ...scrollRevealOption,
});

ScrollReveal().reveal(".about__content .section__description", {
  ...scrollRevealOption,
  delay: 500,
});

ScrollReveal().reveal(".about__content .about__btn", {
  ...scrollRevealOption,
  delay: 1000,
});

// service container
ScrollReveal().reveal(".service__card", {
  ...scrollRevealOption,
  interval: 500,
});

// portfolio container
ScrollReveal().reveal(".portfolio__card", {
  duration: 1000,
  interval: 500,
});
// ================== ACHIEVEMENT LOADER ==================
const achievementSection = document.querySelector(".achievement__container");
const progressFills = document.querySelectorAll(".progress__fill");
const counters = document.querySelectorAll(".achievement__card h3");

let achievementAnimated = false;

function animateAchievements() {
  if (achievementAnimated) return; // ek hi dafa run hoga

  progressFills.forEach((fill, index) => {
    const target = parseInt(fill.style.width); // jo width inline style mein di hai
    fill.style.width = "0"; // start from 0

    // Animate fill
    setTimeout(() => {
      fill.style.width = target + "%";
    }, index * 200);

    // Animate counter text
    let start = 0;
    const end = target;
    const counterElement = counters[index];
    const duration = 2000; // 2 sec
    const stepTime = Math.abs(Math.floor(duration / end));

    const timer = setInterval(() => {
      start++;
      counterElement.innerText = start + "%";
      if (start >= end) {
        clearInterval(timer);
      }
    }, stepTime);
  });

  achievementAnimated = true;
}

// Intersection Observer to trigger on scroll
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateAchievements();
    }
  });
}, { threshold: 0.3 });

if (achievementSection) {
  observer.observe(achievementSection);
}
document.addEventListener("DOMContentLoaded", () => {
  const progressBars = document.querySelectorAll(".progress__fill");

  progressBars.forEach(bar => {
    let target = bar.getAttribute("data-progress");
    setTimeout(() => {
      bar.style.width = target + "%";
    }, 500);
  });
});

