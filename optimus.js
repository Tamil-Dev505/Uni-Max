// HAMBURGER MENU TOGGLE
const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("navMenu");
const megaDropdown = document.querySelector('.mega-dropdown');

if (hamburger && navMenu) {
  hamburger.addEventListener("click", (e) => {
    e.stopPropagation();
    hamburger.classList.toggle("active");
    navMenu.classList.toggle("active");
    
    // Close dropdown when menu toggles
    if (megaDropdown) {
      megaDropdown.classList.remove("active");
    }
  });

  // Close menu when clicking on a link
  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
      if (megaDropdown) {
        megaDropdown.classList.remove("active");
      }
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".navbar")) {
      hamburger.classList.remove("active");
      navMenu.classList.remove("active");
      if (megaDropdown) {
        megaDropdown.classList.remove("active");
      }
    }
  });
}

/* SLIDER */
let slides = document.querySelectorAll(".slide");
let dots = document.querySelectorAll(".dot");
let index = 0;
let interval;
let isAnimating = false;

function showSlide(i) {
  if (isAnimating) return;
  isAnimating = true;

  // Remove active and animation classes from all slides
  slides.forEach(slide => {
    slide.classList.remove("active");
    const titles = slide.querySelectorAll(".hero-title");
    const subtitles = slide.querySelectorAll(".hero-subtitle");
    const buttons = slide.querySelectorAll(".slide-in-btn");
    
    titles.forEach(title => {
      title.classList.remove("fade-in", "zoom-in", "slide-up");
    });
    subtitles.forEach(subtitle => {
      subtitle.classList.remove("fade-in-delayed", "zoom-in-delayed", "slide-up-delayed");
    });
    buttons.forEach(btn => {
      btn.classList.remove("slide-in-btn");
    });
  });

  // Remove active class from dots
  dots.forEach(dot => dot.classList.remove("active"));

  // Add active class to new slide and reapply animations
  slides[i].classList.add("active");
  dots[i].classList.add("active");

  // Trigger animations by re-adding classes
  setTimeout(() => {
    const titles = slides[i].querySelectorAll(".hero-title");
    const subtitles = slides[i].querySelectorAll(".hero-subtitle");
    const buttons = slides[i].querySelectorAll(".slide-in-btn");
    const slideAnimation = slides[i].dataset.animation;

    titles.forEach(title => {
      switch(slideAnimation) {
        case 'fade':
          title.classList.add("fade-in");
          break;
        case 'zoom':
          title.classList.add("zoom-in");
          break;
        case 'slide':
          title.classList.add("slide-up");
          break;
      }
    });

    subtitles.forEach(subtitle => {
      switch(slideAnimation) {
        case 'fade':
          subtitle.classList.add("fade-in-delayed");
          break;
        case 'zoom':
          subtitle.classList.add("zoom-in-delayed");
          break;
        case 'slide':
          subtitle.classList.add("slide-up-delayed");
          break;
      }
    });

    buttons.forEach(btn => {
      btn.classList.add("slide-in-btn");
    });

    isAnimating = false;
  }, 50);
}

function nextSlide() {
  index = (index + 1) % slides.length;
  showSlide(index);
}

function prevSlide() {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
}

document.querySelector(".next").onclick = nextSlide;
document.querySelector(".prev").onclick = prevSlide;

dots.forEach((dot, i) => {
  dot.onclick = () => {
    index = i;
    showSlide(index);
  };
});

/* VIDEO MODAL */
const openVideo = document.getElementById("openVideo");
const videoModal = document.getElementById("videoModal");
const videoClose = document.getElementById("videoClose");
const videoFrame = document.getElementById("videoFrame");

openVideo.addEventListener("click", (e) => {
  e.preventDefault();
  videoModal.classList.add("active");
  videoFrame.src = "https://youtu.be/R2MXWZQKH4k?autoplay=1";
});

videoClose.addEventListener("click", closeVideo);
videoModal.addEventListener("click", (e) => {
  if (e.target === videoModal) closeVideo();
});

function closeVideo() {
  videoModal.classList.remove("active");
  videoFrame.src = "";
}

/* AUTO SLIDE */
interval = setInterval(nextSlide, 5000);

/* DROPDOWN MENU */
document.addEventListener("DOMContentLoaded", () => {
  const dropdownLink = document.querySelector(".nav-item.dropdown > a");
  const dropdownMenu = document.querySelector(".dropdown-menu");

  if (!dropdownLink || !dropdownMenu) return;

  dropdownLink.addEventListener("click", (e) => {
    if (window.innerWidth <= 1024) {
      e.preventDefault();
      dropdownMenu.classList.toggle("active");
    }
  });
});

// Toggle products dropdown on mobile
const productToggle = document.querySelector('.dropdown-toggle');
let dropdownOpen = false;

if (productToggle && megaDropdown) {
  // Handle both click and touch events
  function handleProductToggle(e) {
    if (window.innerWidth <= 1024) {
      // If dropdown is already open, allow normal navigation
      if (dropdownOpen) {
        dropdownOpen = false;
        return;
      }
      // First touch/click opens the dropdown
      e.preventDefault();
      e.stopPropagation();
      megaDropdown.classList.add('active');
      dropdownOpen = true;
    }
  }

  productToggle.addEventListener('click', handleProductToggle);
  productToggle.addEventListener('touchend', handleProductToggle);

  // Close when clicking/touching outside (mobile)
  document.addEventListener('click', function (e) {
    if (window.innerWidth <= 1024) {
      if (!e.target.closest('.nav-item.dropdown')) {
        megaDropdown.classList.remove('active');
        dropdownOpen = false;
      }
    }
  });

  document.addEventListener('touchend', function (e) {
    if (window.innerWidth <= 1024) {
      if (!e.target.closest('.nav-item.dropdown')) {
        megaDropdown.classList.remove('active');
        dropdownOpen = false;
      }
    }
  });

  // Reset on resize
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024) {
      megaDropdown.classList.remove('active');
      dropdownOpen = false;
    }
  });
}

