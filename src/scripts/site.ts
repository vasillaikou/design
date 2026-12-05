document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector<HTMLElement>('.navbar');
  const aboutSection = document.querySelector('#about');

  if (navbar && aboutSection) {
    const updateNavbarVisibility = () => {
      navbar.classList.toggle('is-hidden', aboutSection.getBoundingClientRect().top <= 0);
    };

    window.addEventListener('scroll', updateNavbarVisibility, { passive: true });
    updateNavbarVisibility();
  }

  const projectImage = document.querySelector('.project-gallery img');
  if (navbar && projectImage) {
    const updateProjectNavbarVisibility = () => {
      navbar.classList.toggle('is-hidden', projectImage.getBoundingClientRect().top <= navbar.offsetHeight);
    };

    window.addEventListener('scroll', updateProjectNavbarVisibility, { passive: true });
    window.addEventListener('resize', updateProjectNavbarVisibility);
    updateProjectNavbarVisibility();
  }

  // Плавная прокрутка по кнопке "Мои работы" и пунктам меню с якорями
  const anchorLinks = document.querySelectorAll('a[href^="#"]');

  anchorLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href') ?? '';
      if (targetId.length > 1) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });

  const workItems = [...document.querySelectorAll<HTMLElement>('.work-slot > .work-item')];
  if (workItems.length) {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const desktopLandscape = window.matchMedia('(width > 960px) and (orientation: landscape)');
    let revealObserver: IntersectionObserver | undefined;
    let frame = 0;

    const updateWorkPositions = () => {
      frame = 0;
      if (reducedMotion.matches || desktopLandscape.matches) return;

      const viewportWidth = document.documentElement.clientWidth;
      const viewportHeight = window.innerHeight;
      const offsets = workItems.map(item => {
        // Измеряем неподвижный ряд, чтобы сдвиг карточки не влиял на прогресс.
        const row = item.parentElement!.getBoundingClientRect();
        const width = item.offsetWidth;
        const left = row.left + item.offsetLeft;
        const fromLeft = left + width / 2 <= viewportWidth / 2;
        const leftEdge = -left - width;
        const rightEdge = viewportWidth - left;
        const start = fromLeft ? leftEdge : rightEdge;
        const end = fromLeft ? rightEdge : leftEdge;
        const progress = Math.min(1, Math.max(0, 1 - row.top / viewportHeight));

        return start + (end - start) * progress;
      });

      workItems.forEach((item, index) => {
        item.style.setProperty('--work-offset', `${offsets[index]}px`);
      });
    };

    const scheduleWorkPositions = () => {
      if (!frame && !reducedMotion.matches && !desktopLandscape.matches) {
        frame = requestAnimationFrame(updateWorkPositions);
      }
    };

    const updateWorkAnimation = () => {
      revealObserver?.disconnect();
      revealObserver = undefined;

      if (desktopLandscape.matches && !reducedMotion.matches && 'IntersectionObserver' in window) {
        revealObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        }, { threshold: 0.15 });
      }

      workItems.forEach(item => {
        item.classList.toggle('scroll-reveal', Boolean(revealObserver));
        if (!item.classList.contains('is-visible')) revealObserver?.observe(item);
      });

      if (!frame) updateWorkPositions();
    };

    window.addEventListener('scroll', scheduleWorkPositions, { passive: true });
    window.addEventListener('resize', scheduleWorkPositions);
    window.addEventListener('pageshow', scheduleWorkPositions);
    reducedMotion.addEventListener('change', updateWorkAnimation);
    desktopLandscape.addEventListener('change', updateWorkAnimation);
    updateWorkAnimation();
  }

  const contactForm = document.querySelector('#contact-form');
  if (contactForm) {
    const emailInput = contactForm.querySelector('#contact-email');
    if (emailInput instanceof HTMLInputElement) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const subject = encodeURIComponent('Portfolio inquiry');
        const body = encodeURIComponent(`Please contact me at ${emailInput.value}.`);
        window.location.href = `mailto:vasillaikou5@gmail.com?subject=${subject}&body=${body}`;
      });
    }
  }

  // Повторный запуск Gaussian Blur анимации при возврате на вкладку или перезагрузке
  const animatedElements = document.querySelectorAll<HTMLElement>('.blur-reveal, .blur-reveal-delay');
  animatedElements.forEach(el => {
    el.style.willChange = 'filter, opacity, transform';
    el.addEventListener('animationend', () => {
      el.style.willChange = 'auto';
    }, { once: true });
  });
});
