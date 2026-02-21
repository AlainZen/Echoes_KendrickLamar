const VHSEffects = {
  overlay: document.querySelector('.vhs-overlay'),
  noise: document.querySelector('.noise'),
  scanlines: document.querySelector('.scanlines'),

  staticBurst: function() {
    if (!this.noise) return;
    
    const originalOpacity = this.noise.style.opacity;
    this.noise.style.opacity = '0.15';
    this.noise.style.filter = 'contrast(1.5) brightness(1.2)';
    
    setTimeout(() => {
      this.noise.style.opacity = originalOpacity;
      this.noise.style.filter = 'none';
    }, 150);
  },

  screenFlash: function() {
    if (!this.overlay) return;
    
    const originalBg = this.overlay.style.backgroundColor;
    this.overlay.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
    this.overlay.style.transition = 'background-color 0.1s ease';
    
    setTimeout(() => {
      this.overlay.style.backgroundColor = originalBg;
    }, 100);
  },

  randomGlitch: function() {
    const body = document.body;
    const originalTransform = body.style.transform;
    const originalFilter = body.style.filter;
    const x = (Math.random() - 0.5) * 10;
    const y = (Math.random() - 0.5) * 5;
    
    body.style.transform = `translate(${x}px, ${y}px)`;
    body.style.filter = `hue-rotate(${Math.random() * 90}deg)`;

    this.staticBurst();

    setTimeout(() => {
      body.style.transform = originalTransform;
      body.style.filter = originalFilter;
    }, 100 + Math.random() * 200);
  }
};

function startRandomStatic() {
  const scheduleNext = () => {
    const delay = 5000 + Math.random() * 10000;
    
    setTimeout(() => {
      if (Math.random() > 0.7) {
        VHSEffects.randomGlitch();
      } else {
        VHSEffects.staticBurst();
      }
      scheduleNext();
    }, delay);
  };
  
  scheduleNext();
}

function initCursorEffects() {
  const cursor = document.createElement('div');
  cursor.className = 'custom-cursor';
  cursor.style.cssText = `
    position: fixed;
    width: 20px;
    height: 20px;
    border: 2px solid rgba(255, 255, 255, 0.5);
    border-radius: 50%;
    pointer-events: none;
    z-index: 10000;
    transition: transform 0.1s ease;
    mix-blend-mode: difference;
    display: none;
  `;
  document.body.appendChild(cursor);

  document.addEventListener('mousemove', (e) => {
    cursor.style.display = 'block';
    cursor.style.left = e.clientX - 10 + 'px';
    cursor.style.top = e.clientY - 10 + 'px';
  });

  const interactive = document.querySelectorAll('a, button, .album-card, .generator-controls input, .generator-controls select');
  interactive.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(2)';
      cursor.style.borderColor = 'rgba(255, 255, 255, 0.8)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      cursor.style.borderColor = 'rgba(255, 255, 255, 0.5)';
    });
  });
}

function initParallax() {
  const hero = document.querySelector('.hero-container');
  if (!hero) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    if (scrolled < window.innerHeight) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        hero.style.opacity = 1 - (scrolled / 700);
    }
  });
}

function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
          target.scrollIntoView({
            behavior: 'smooth'
          });
      }
    });
  });
}

window.VHSEffects = VHSEffects;

document.addEventListener('DOMContentLoaded', () => {
  initParallax();
  initSmoothScroll();
  initCursorEffects();
  startRandomStatic();
});
