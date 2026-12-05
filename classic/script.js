document.addEventListener("DOMContentLoaded", () => {
  // Скрываем меню при прокрутке до содержимого страницы.
  const navbar = document.querySelector(".navbar");
  const aboutSection = document.querySelector("#about");

  if (navbar && aboutSection) {
    const updateNavbarVisibility = () => {
      navbar.classList.toggle("is-hidden", aboutSection.getBoundingClientRect().top <= 0);
    };

    window.addEventListener("scroll", updateNavbarVisibility, { passive: true });
    updateNavbarVisibility();
  }

  const projectImage = document.querySelector(".project-gallery img");
  if (navbar && projectImage) {
    const updateProjectNavbarVisibility = () => {
      navbar.classList.toggle("is-hidden", projectImage.getBoundingClientRect().top <= navbar.offsetHeight);
    };

    window.addEventListener("scroll", updateProjectNavbarVisibility, { passive: true });
    window.addEventListener("resize", updateProjectNavbarVisibility);
    updateProjectNavbarVisibility();
  }

  // Плавная прокрутка по кнопке "Мои работы" и пунктам меню с якорями
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href") ?? "";
      if (targetId.length > 1) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    });
  });

  // Показываем карточку, когда она попадает в видимую часть страницы.
  const workItems = document.querySelectorAll(".work-item");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const workItemObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );

    workItems.forEach((item) => {
      item.classList.add("scroll-reveal");
      workItemObserver.observe(item);
    });
  }

  // Собираем черновик письма для почтового приложения.
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    const emailInput = contactForm.querySelector("#contact-email");
    if (emailInput instanceof HTMLInputElement) {
      contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const subject = encodeURIComponent("Portfolio inquiry");
        const body = encodeURIComponent(`Please contact me at ${emailInput.value}.`);
        window.location.href = `mailto:vasillaikou5@gmail.com?subject=${subject}&body=${body}`;
      });
    }
  }

  // После анимации убираем подсказку браузеру об изменяемых свойствах.
  const animatedElements = document.querySelectorAll(".blur-reveal, .blur-reveal-delay");
  animatedElements.forEach((el) => {
    el.style.willChange = "filter, opacity, transform";
    el.addEventListener(
      "animationend",
      () => {
        el.style.willChange = "auto";
      },
      { once: true },
    );
  });
});
