
    /* ── NAV SCROLL ── */
    const nav = document.getElementById('nav');
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });

    /* ── HAMBURGER ── */
    const ham = document.getElementById('hamburger');
    const mob = document.getElementById('mobileMenu');
    ham.addEventListener('click', () => mob.classList.toggle('open'));
    function closeMobile() { mob.classList.remove('open') }

    /* ── SCROLL REVEAL ── */
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('visible');
          observer.unobserve(e.target);
        }
      });
    }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(r => observer.observe(r));

    /* ── COUNTERS ── */
    function animateCounter(el) {
      const target = +el.dataset.target;
      const duration = 1800;
      const step = target / duration * 16;
      let current = 0;
      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = Math.round(current);
        if (current >= target) clearInterval(timer);
      }, 16);
    }
    const counterObs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCounter(e.target);
          counterObs.unobserve(e.target);
        }
      });
    }, { threshold: .5 });
    document.querySelectorAll('.counter').forEach(c => counterObs.observe(c));

    /* ── SMOOTH ACTIVE NAV ── */
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 120) current = s.id;
      });
      navLinks.forEach(l => {
        l.style.color = l.getAttribute('href') === '#' + current ? 'var(--green-600)' : '';
        l.style.background = l.getAttribute('href') === '#' + current ? 'var(--green-50)' : '';
      });
    }, { passive: true });

