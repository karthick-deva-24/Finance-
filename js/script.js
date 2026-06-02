document.addEventListener("DOMContentLoaded", () => {
  // --- HEADER SCROLL EFFECT ---
  const header = document.querySelector(".header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  });

  // --- MOBILE MENU TOGGLE ---
  const hamburger = document.querySelector(".hamburger");
  const navLinks = document.querySelector(".nav-links");

  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      hamburger.classList.toggle("active");
      navLinks.classList.toggle("active");
    });

    // Close menu when link is clicked
    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", () => {
        hamburger.classList.remove("active");
        navLinks.classList.remove("active");
      });
    });
  }

  // --- ACTIVE NAVBAR LINK ---
  const currentPath = window.location.pathname;
  const pageName = currentPath.substring(currentPath.lastIndexOf("/") + 1);

  document.querySelectorAll(".nav-link").forEach(link => {
    const href = link.getAttribute("href");
    if (pageName === href || (pageName === "" && href === "index.html")) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });

  // --- SCROLL REVEAL ANIMATION ---
  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length > 0) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            // Optional: stop observing once revealed
            // revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
      }
    );

    revealElements.forEach((el) => {
      revealObserver.observe(el);
    });
  }

  // --- TESTIMONIALS SLIDER ---
  const testimonials = document.querySelectorAll(".testi-card");
  const prevBtn = document.querySelector(".control-btn.prev");
  const nextBtn = document.querySelector(".control-btn.next");

  if (testimonials.length > 0) {
    let currentIndex = 0;

    const showTestimonial = (index) => {
      testimonials.forEach((card, idx) => {
        card.classList.remove("active");
        if (idx === index) {
          card.classList.add("active");
        }
      });
    };

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
        showTestimonial(currentIndex);
      });

      nextBtn.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % testimonials.length;
        showTestimonial(currentIndex);
      });
    }

    // Auto rotate every 8 seconds
    setInterval(() => {
      currentIndex = (currentIndex + 1) % testimonials.length;
      showTestimonial(currentIndex);
    }, 8000);
  }

  // --- SERVICES PAGE: INVESTMENT CALCULATOR ---
  const calcAmountInput = document.getElementById("calc-amount");
  const calcRateInput = document.getElementById("calc-rate");
  const calcYearsInput = document.getElementById("calc-years");

  const labelAmount = document.getElementById("label-amount");
  const labelRate = document.getElementById("label-rate");
  const labelYears = document.getElementById("label-years");

  const resultAmount = document.getElementById("result-amount");
  const resultInvested = document.getElementById("result-invested");
  const resultInterest = document.getElementById("result-interest");

  if (calcAmountInput && calcRateInput && calcYearsInput) {
    const calculateWealth = () => {
      const principal = parseFloat(calcAmountInput.value);
      const rate = parseFloat(calcRateInput.value) / 100;
      const years = parseInt(calcYearsInput.value);

      // Annual compounding formula: A = P * (1 + r)^t
      const total = principal * Math.pow((1 + rate), years);
      const invested = principal;
      const interestEarned = total - invested;

      // Update Slider Values Text
      labelAmount.textContent = `$${principal.toLocaleString()}`;
      labelRate.textContent = `${(rate * 100).toFixed(1)}%`;
      labelYears.textContent = `${years} Year${years > 1 ? 's' : ''}`;

      // Update Outputs
      resultAmount.textContent = `$${Math.round(total).toLocaleString()}`;
      resultInvested.textContent = `$${Math.round(invested).toLocaleString()}`;
      resultInterest.textContent = `$${Math.round(interestEarned).toLocaleString()}`;
    };

    // Attach listeners
    calcAmountInput.addEventListener("input", calculateWealth);
    calcRateInput.addEventListener("input", calculateWealth);
    calcYearsInput.addEventListener("input", calculateWealth);

    // Initial calculation
    calculateWealth();
  }

  // --- SERVICES PAGE: PRICING TOGGLE ---
  const pricingCheckbox = document.getElementById("billing-checkbox");
  const basicPrice = document.getElementById("price-basic");
  const proPrice = document.getElementById("price-pro");
  const enterprisePrice = document.getElementById("price-enterprise");
  const billingLabels = document.querySelectorAll(".billing-label");

  if (pricingCheckbox) {
    const updatePrices = () => {
      const isYearly = pricingCheckbox.checked;
      
      // Toggle active styling on label
      if (billingLabels.length >= 2) {
        if (isYearly) {
          billingLabels[0].classList.remove("active");
          billingLabels[1].classList.add("active");
        } else {
          billingLabels[0].classList.add("active");
          billingLabels[1].classList.remove("active");
        }
      }

      // Rates: Basic ($199/mo or $149/mo yearly), Pro ($499/mo or $399/mo yearly), Enterprise ($999/mo or $799/mo yearly)
      if (isYearly) {
        if (basicPrice) basicPrice.innerHTML = "$149<span>/month</span>";
        if (proPrice) proPrice.innerHTML = "$399<span>/month</span>";
        if (enterprisePrice) enterprisePrice.innerHTML = "$799<span>/month</span>";
      } else {
        if (basicPrice) basicPrice.innerHTML = "$199<span>/month</span>";
        if (proPrice) proPrice.innerHTML = "$499<span>/month</span>";
        if (enterprisePrice) enterprisePrice.innerHTML = "$999<span>/month</span>";
      }
    };

    pricingCheckbox.addEventListener("change", updatePrices);
  }

  // --- CONTACT PAGE: FAQ ACCORDION ---
  const faqQuestions = document.querySelectorAll(".faq-question");

  faqQuestions.forEach(question => {
    question.addEventListener("click", () => {
      const item = question.parentElement;
      const answer = item.querySelector(".faq-answer");
      const isActive = item.classList.contains("active");

      // Close all FAQs first
      document.querySelectorAll(".faq-item").forEach(faq => {
        faq.classList.remove("active");
        faq.querySelector(".faq-answer").style.maxHeight = "0px";
      });

      // If clicked item was not active, open it
      if (!isActive) {
        item.classList.add("active");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  // --- CONTACT PAGE: FORM VALIDATION ---
  const contactForm = document.getElementById("contactForm");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      let isValid = true;
      const inputs = contactForm.querySelectorAll("input[required], textarea[required]");

      inputs.forEach(input => {
        // Simple validation
        if (!input.value.trim()) {
          isValid = false;
          input.style.borderColor = "#ef4444"; // red
        } else {
          input.style.borderColor = "var(--glass-border)";
          
          // Specific email check
          if (input.type === "email") {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(input.value.trim())) {
              isValid = false;
              input.style.borderColor = "#ef4444";
            }
          }
        }
      });

      if (isValid) {
        // Show success animation/container
        const originalContent = contactForm.innerHTML;
        contactForm.style.transition = "opacity 0.3s ease";
        contactForm.style.opacity = "0";

        setTimeout(() => {
          contactForm.innerHTML = `
            <div class="form-success-message" style="text-align: center; padding: 3rem 1rem; opacity: 0; transition: opacity 0.5s ease;">
              <div style="font-size: 4rem; color: var(--accent-green); margin-bottom: 1.5rem;">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                  <polyline points="22 4 12 14.01 9 11.01"></polyline>
                </svg>
              </div>
              <h3 style="font-size: 1.75rem; font-weight: 700; margin-bottom: 1rem;">Message Sent Successfully!</h3>
              <p style="color: var(--text-secondary); margin-bottom: 2rem;">Thank you for contacting Stackly. Our financial advisors will reach out to you within 24 hours.</p>
              <button class="btn btn-primary" onclick="window.location.reload();">Send Another Message</button>
            </div>
          `;
          contactForm.style.opacity = "1";
          const successDiv = contactForm.querySelector(".form-success-message");
          setTimeout(() => {
            successDiv.style.opacity = "1";
          }, 50);
        }, 300);
      }
    });

    // Reset borders on typing
    contactForm.querySelectorAll("input, textarea").forEach(input => {
      input.addEventListener("input", () => {
        input.style.borderColor = "var(--glass-border)";
      });
    });
  }
});
