// Initialize AOS (Animate On Scroll)
AOS.init({
  duration: 1000,
  easing: "ease-in-out",
  once: true,
  mirror: false,
});

// Counter Animation
function animateCounters() {
  const counters = document.querySelectorAll(".counter");

  counters.forEach((counter) => {
    const target = parseInt(counter.getAttribute("data-target"));
    const increment = target / 100;
    let current = 0;

    const updateCounter = () => {
      if (current < target) {
        current += increment;
        counter.textContent = Math.floor(current).toLocaleString();
        requestAnimationFrame(updateCounter);
      } else {
        counter.textContent = target.toLocaleString();
      }
    };

    // Start animation when element is in view
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          updateCounter();
          observer.unobserve(entry.target);
        }
      });
    });

    observer.observe(counter);
  });
}

// Smooth scrolling for anchor links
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

// Scroll down arrow functionality
document.querySelector(".scroll-down-arrow")?.addEventListener("click", () => {
  document.querySelector(".stats-section").scrollIntoView({
    behavior: "smooth",
  });
});

// Navbar background on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 100) {
    navbar.style.background = "rgba(22, 28, 45, 0.95)";
    navbar.style.backdropFilter = "blur(10px)";
  } else {
    navbar.style.background = "transparent";
    navbar.style.backdropFilter = "none";
  }
});

// Form validation and submission
document.querySelector("form")?.addEventListener("submit", function (e) {
  e.preventDefault();

  const email = this.querySelector('input[type="email"]').value;

  if (email) {
    // Show success message
    const button = this.querySelector("button");
    const originalText = button.textContent;

    button.textContent = "Subscribed! ✓";
    button.classList.add("btn-success");
    button.classList.remove("btn-primary");

    setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove("btn-success");
      button.classList.add("btn-primary");
      this.reset();
    }, 3000);
  }
});

// Parallax effect for hero section
window.addEventListener("scroll", () => {
  const scrolled = window.pageYOffset;
  const heroImg = document.querySelector(".hero-bg img");

  if (heroImg) {
    heroImg.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

// Initialize counters when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  animateCounters();
});

// Loading animation for images
document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("load", function () {
    this.style.opacity = "1";
  });
});

// Video play button functionality
document
  .querySelector(".video-play-btn")
  ?.addEventListener("click", function (e) {
    e.preventDefault();

    // Create modal or redirect to video
    const modal = document.createElement("div");
    modal.className = "video-modal";
    modal.innerHTML = `
    <div class="video-modal-content">
      <span class="video-close">&times;</span>
      <iframe width="800" height="450" 
              src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
              frameborder="0" allowfullscreen>
      </iframe>
    </div>
  `;

    document.body.appendChild(modal);

    // Close modal functionality
    modal.querySelector(".video-close").addEventListener("click", () => {
      document.body.removeChild(modal);
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        document.body.removeChild(modal);
      }
    });
  });

// Add CSS for video modal
const videoModalCSS = `
.video-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.9);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  animation: fadeIn 0.3s ease;
}

.video-modal-content {
  position: relative;
  max-width: 90%;
  max-height: 90%;
}

.video-close {
  position: absolute;
  top: -40px;
  right: 0;
  color: white;
  font-size: 30px;
  cursor: pointer;
  z-index: 10000;
}

@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (max-width: 768px) {
  .video-modal-content iframe {
    width: 100%;
    height: 250px;
  }
}
`;

// Inject video modal CSS
const style = document.createElement("style");
style.textContent = videoModalCSS;
document.head.appendChild(style);
