// Theme Toggle Functionality
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const body = document.body;

// Check for saved theme preference or default to 'light'
const currentTheme = localStorage.getItem("theme") || "light";
body.setAttribute("data-theme", currentTheme);

// Update icon based on current theme
if (currentTheme === "dark") {
  themeIcon.classList.replace("fa-moon", "fa-sun");
}

themeToggle.addEventListener("click", () => {
  const currentTheme = body.getAttribute("data-theme");
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  body.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);

  // Update icon
  if (newTheme === "dark") {
    themeIcon.classList.replace("fa-moon", "fa-sun");
  } else {
    themeIcon.classList.replace("fa-sun", "fa-moon");
  }
});

// Smooth Scrolling for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Mobile Navigation Toggle
const hamburger = document.querySelector(".hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navMenu.classList.toggle("active");
});

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-link").forEach((n) =>
  n.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navMenu.classList.remove("active");
  })
);

// Navbar Background on Scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(255, 255, 255, 0.95)";
    if (body.getAttribute("data-theme") === "dark") {
      navbar.style.background = "rgba(17, 24, 39, 0.95)";
    }
  } else {
    navbar.style.background = "rgba(255, 255, 255, 0.8)";
    if (body.getAttribute("data-theme") === "dark") {
      navbar.style.background = "rgba(17, 24, 39, 0.8)";
    }
  }
});

// Intersection Observer for Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements for animation
document
  .querySelectorAll(
    ".experience-card, .project-card, .skill-category, .contact-method"
  )
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease";
    observer.observe(el);
  });

// Form Submission
const contactForm = document.querySelector(".contact-form form");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault();

  // Get form data
  const formData = new FormData(contactForm);
  const name =
    formData.get("name") ||
    contactForm.querySelector('input[name="name"]').value;
  const email =
    formData.get("email") ||
    contactForm.querySelector('input[name="email"]').value;
  const subject =
    formData.get("subject") ||
    contactForm.querySelector('input[name="subject"]').value;
  const message =
    formData.get("message") ||
    contactForm.querySelector('textarea[name="message"]').value;

  // Simple validation
  if (!name || !email || !subject || !message) {
    alert("Please fill in all fields");
    return;
  }

  // Simulate form submission
  const submitBtn = contactForm.querySelector(".btn-primary");
  const originalText = submitBtn.innerHTML;
  submitBtn.innerHTML =
    '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
  submitBtn.disabled = true;

  setTimeout(() => {
    alert("Thank you for your message! I'll get back to you soon.");
    contactForm.reset();
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  }, 2000);
});

// Active Navigation Link Highlighting
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

// Typing Animation for Hero Title
const heroTitle = document.querySelector(".hero-title");
if (heroTitle) {
  const titleText = "Kumar Vivek";
  let index = 0;

  function typeWriter() {
    if (index < titleText.length) {
      heroTitle.innerHTML =
        titleText.slice(0, index + 1) + '<span class="cursor">|</span>';
      index++;
      setTimeout(typeWriter, 100);
    } else {
      heroTitle.innerHTML = titleText;
    }
  }

  // Start typing animation when page loads
  window.addEventListener("load", () => {
    setTimeout(typeWriter, 1000);
  });
}

// Parallax Effect for Floating Elements
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const floatingItems = document.querySelectorAll(".floating-item");

  floatingItems.forEach((item, index) => {
    const speed = (index + 1) * 0.5;
    const yPos = -(scrolled * speed);
    item.style.transform = `translateY(${yPos}px)`;
  });
});

// Skills Animation on Scroll
const skillBars = document.querySelectorAll(".skill-progress");
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const progress = entry.target.getAttribute("data-progress");
        entry.target.style.width = progress + "%";
      }
    });
  },
  { threshold: 0.5 }
);

skillBars.forEach((bar) => {
  skillObserver.observe(bar);
});

// Smooth reveal animations for cards
const cards = document.querySelectorAll(
  ".experience-card, .project-card, .skill-category"
);
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }, index * 100);
      }
    });
  },
  { threshold: 0.1 }
);

cards.forEach((card) => {
  card.style.opacity = "0";
  card.style.transform = "translateY(50px)";
  card.style.transition = "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
  revealObserver.observe(card);
});

// Add cursor follow effect for theme toggle
document.addEventListener("mousemove", (e) => {
  const themeToggle = document.querySelector(".theme-toggle");
  const rect = themeToggle.getBoundingClientRect();
  const x = e.clientX - rect.left - rect.width / 2;
  const y = e.clientY - rect.top - rect.height / 2;
  const distance = Math.sqrt(x * x + y * y);

  if (distance < 100) {
    const intensity = (100 - distance) / 100;
    themeToggle.style.transform = `translate(${x * intensity * 0.3}px, ${
      y * intensity * 0.3
    }px) scale(${1 + intensity * 0.1})`;
  } else {
    themeToggle.style.transform = "translate(0, 0) scale(1)";
  }
});

// Add loading animation
window.addEventListener("load", () => {
  document.body.classList.add("loaded");

  // Animate hero elements
  const heroElements = document.querySelectorAll(
    ".hero-greeting, .hero-title, .hero-subtitle, .hero-description, .hero-buttons, .hero-stats"
  );
  heroElements.forEach((el, index) => {
    setTimeout(() => {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }, index * 200);
  });
});

// Initialize page
document.addEventListener("DOMContentLoaded", () => {
  // Set initial styles for animated elements
  const animatedElements = document.querySelectorAll(
    ".hero-greeting, .hero-title, .hero-subtitle, .hero-description, .hero-buttons, .hero-stats"
  );
  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
  });
});
