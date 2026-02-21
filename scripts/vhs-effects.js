// =========================
// VHS EFFECTS SYSTEM
// =========================

class VHSEffects {
  constructor() {
    this.init();
  }

  init() {
    this.glitchTitle();
    this.vhsTracking();
    this.rgbSplit();
    this.scrollAnimations();
    this.timestampCounter();
    this.randomGlitches();
    this.hoverEffects();
    this.buttonGlitchLoop();
    this.scrollProgress();
  }

  // =========================
  // GLITCH TITLE EFFECT
  // =========================
  glitchTitle() {
    const glitchText = document.querySelector('.glitch-text h1');
    if (!glitchText) return;

    const originalText = glitchText.textContent;

    setInterval(() => {
      if (Math.random() > 0.95) {
        const glitchChars = '▓▒░█▄▀▐║╬═╣╗╝╚';
        let glitchedText = '';
        
        for (let i = 0; i < originalText.length; i++) {
          if (Math.random() > 0.9) {
            glitchedText += glitchChars[Math.floor(Math.random() * glitchChars.length)];
          } else {
            glitchedText += originalText[i];
          }
        }
        
        glitchText.textContent = glitchedText;
        
        setTimeout(() => {
          glitchText.textContent = originalText;
        }, 50 + Math.random() * 100);
      }
    }, 2000);
  }

  // =========================
  // VHS TRACKING DISTORTION
  // =========================
  vhsTracking() {
    const targets = document.querySelectorAll('.vhs-overlay, .scanlines, .noise');

    setInterval(() => {
      if (Math.random() > 0.98) {
        const offset = Math.random() * 8 - 4;
        targets.forEach(t => {
          t.style.transform = `translateX(${offset}px)`;
        });

        setTimeout(() => {
          targets.forEach(t => {
            t.style.transform = 'translateX(0)';
          });
        }, 50);
      }
    }, 500);
  }

  // =========================
  // RGB SPLIT EFFECT
  // =========================
  rgbSplit() {
    const hero = document.querySelector('.hero h1');
    if (!hero) return;

    setInterval(() => {
      if (Math.random() > 0.97) {
        const offset = Math.random() * 5;
        hero.style.textShadow = `
          ${offset}px 0 0 rgba(255, 0, 0, 0.5),
          ${-offset}px 0 0 rgba(0, 255, 255, 0.5),
          0 0 20px rgba(255, 255, 255, 0.5),
          0 0 40px rgba(255, 255, 255, 0.3)
        `;
        
        setTimeout(() => {
          hero.style.textShadow = `
            0 0 20px rgba(255, 255, 255, 0.5),
            0 0 40px rgba(255, 255, 255, 0.3)
          `;
        }, 100);
      }
    }, 1000);
  }

  // =========================
  // SCROLL ANIMATIONS
  // =========================
  scrollAnimations() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, observerOptions);

    // Animate sections
    const sections = document.querySelectorAll('.bio, .discography, .moodboard, .generator');
    sections.forEach(section => {
      section.style.opacity = '0';
      section.style.transform = 'translateY(50px)';
      section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
      observer.observe(section);
    });

    // Animate album cards
    const albumCards = document.querySelectorAll('.album-card');
    albumCards.forEach((card, index) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
      observer.observe(card);
    });

    // Animate mood items
    const moodItems = document.querySelectorAll('.mood-item');
    moodItems.forEach((item, index) => {
      item.style.opacity = '0';
      item.style.transform = 'scale(0.8)';
      item.style.transition = `opacity 0.5s ease ${index * 0.05}s, transform 0.5s ease ${index * 0.05}s`;
      observer.observe(item);
    });
  }

  // =========================
  // TIMESTAMP COUNTER
  // =========================
  timestampCounter() {
    const timestamp = document.getElementById('timestamp');
    if (!timestamp) return;

    let seconds = 0;
    
    setInterval(() => {
      seconds++;
      const hours = Math.floor(seconds / 3600).toString().padStart(2, '0');
      const mins = Math.floor((seconds % 3600) / 60).toString().padStart(2, '0');
      const secs = (seconds % 60).toString().padStart(2, '0');
      timestamp.textContent = `${hours}:${mins}:${secs}`;
    }, 1000);
  }

  // =========================
  // RANDOM GLITCHES
  // =========================
  randomGlitches() {
    const sections = document.querySelectorAll('section');
    
    setInterval(() => {
      if (Math.random() > 0.95) {
        const randomSection = sections[Math.floor(Math.random() * sections.length)];
        const overlay = document.createElement('div');
        overlay.style.cssText = `
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            ${Math.random() > 0.5 ? '90deg' : '180deg'},
            transparent ${Math.random() * 40}%,
            rgba(255, 255, 255, ${Math.random() * 0.1}) ${Math.random() * 50 + 25}%,
            transparent ${Math.random() * 40 + 60}%
          );
          pointer-events: none;
          z-index: 999;
          mix-blend-mode: overlay;
        `;
        
        randomSection.style.position = 'relative';
        randomSection.appendChild(overlay);
        
        setTimeout(() => {
          overlay.remove();
        }, 100);
      }
    }, 3000);
  }

  // =========================
  // HOVER EFFECTS
  // =========================
  hoverEffects() {
    // Album cards hover
    const albumCards = document.querySelectorAll('.album-card');
    albumCards.forEach(card => {
      card.addEventListener('mouseenter', () => {
        const cover = card.querySelector('.album-cover');
        cover.style.filter = 'contrast(1.5) brightness(1.2)';
        cover.style.transform = 'scale(1.05)';
        cover.style.transition = 'all 0.3s ease';
      });
      
      card.addEventListener('mouseleave', () => {
        const cover = card.querySelector('.album-cover');
        cover.style.filter = 'contrast(1.2)';
        cover.style.transform = 'scale(1)';
      });
    });

    // Mood boxes hover with glitch
    const moodBoxes = document.querySelectorAll('.mood-box');
    moodBoxes.forEach(box => {
      box.addEventListener('mouseenter', () => {
        const icon = box.querySelector('.mood-icon');
        const originalIcon = icon.textContent;
        
        const glitchInterval = setInterval(() => {
          const glitchChars = '▓▒░█▄▀▐║╬═╣╗╝╚▼◢◣◤◥';
          icon.textContent = glitchChars[Math.floor(Math.random() * glitchChars.length)].repeat(3);
        }, 50);
        
        box.dataset.glitchInterval = glitchInterval;
      });
      
      box.addEventListener('mouseleave', () => {
        clearInterval(box.dataset.glitchInterval);
        const icon = box.querySelector('.mood-icon');
        // Restore original icon based on parent position
        const icons = ['▓▓▓', '◢◣◢◣', '▒▒▒', '███', '⚡︎⚡︎⚡︎', '▼▼▼'];
        const index = Array.from(moodBoxes).indexOf(box);
        icon.textContent = icons[index] || '▓▓▓';
      });
    });

    // Keywords hover with RGB split
    const keywords = document.querySelectorAll('.keyword');
    keywords.forEach(keyword => {
      keyword.addEventListener('mouseenter', () => {
        keyword.style.textShadow = `
          2px 0 0 rgba(255, 0, 0, 0.5),
          -2px 0 0 rgba(0, 255, 255, 0.5)
        `;
      });
      
      keyword.addEventListener('mouseleave', () => {
        keyword.style.textShadow = 'none';
      });
    });
  }

  // =========================
  // BUTTON GLITCH LOOP
  // =========================
  buttonGlitchLoop() {
    const btn = document.getElementById("generate");
    if (!btn) return;
    const textSpan = btn.querySelector(".btn-text");
    const glitchSpan = btn.querySelector(".btn-glitch");
    if (!textSpan || !glitchSpan) return;

    setInterval(() => {
      if (Math.random() > 0.8) {
        const glitchChars = ['▒', '▓', '░', '█', '▄', '▀', '◢', '◣'];
        glitchSpan.style.display = 'block';
        glitchSpan.style.position = 'absolute';
        glitchSpan.style.left = `${(Math.random() - 0.5) * 6}px`;
        glitchSpan.style.top = `${(Math.random() - 0.5) * 3}px`;
        glitchSpan.style.color = '#fff';
        glitchSpan.textContent = `${glitchChars[Math.floor(Math.random() * glitchChars.length)]} GENERATE COVER`;

        btn.classList.add('btn-glitching');
        setTimeout(() => {
          glitchSpan.style.display = 'none';
          btn.classList.remove('btn-glitching');
        }, 120 + Math.random() * 180);
      }
    }, 1400);
  }

  // =========================
  // SCROLL PROGRESS BAR
  // =========================
  scrollProgress() {
    const bar = document.querySelector('.nav-progress-fill');
    if (!bar) return;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, scrollTop / docHeight));
      bar.style.width = `${progress * 100}%`;
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
  }

  // =========================
  // SCREEN FLASH EFFECT
  // =========================
  static screenFlash() {
    const flash = document.createElement('div');
    flash.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: white;
      z-index: 10000;
      pointer-events: none;
      animation: flash 0.3s ease;
    `;
    
    const style = document.createElement('style');
    style.textContent = `
      @keyframes flash {
        0% { opacity: 0.8; }
        100% { opacity: 0; }
      }
    `;
    document.head.appendChild(style);
    document.body.appendChild(flash);
    
    setTimeout(() => {
      flash.remove();
      style.remove();
    }, 300);
  }

  // =========================
  // STATIC NOISE BURST
  // =========================
  static staticBurst() {
    const noise = document.querySelector('.noise');
    if (!noise) return;
    
    noise.style.opacity = '0.3';
    setTimeout(() => {
      noise.style.opacity = '0.03';
    }, 200);
  }
}

// =========================
// PARALLAX SCROLL EFFECT
// =========================
function initParallax() {
  window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    
    // Hero parallax
    const hero = document.querySelector('.hero-container');
    if (hero) {
      hero.style.transform = `translateY(${scrolled * 0.5}px)`;
      hero.style.opacity = Math.max(1 - scrolled / 600, 0);
    }
    
    // VHS bar parallax
    const vhsBar = document.querySelector('.hero-vhs-bar');
    if (vhsBar) {
      vhsBar.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
  });
}

// =========================
// SMOOTH ANCHOR SCROLL
// =========================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        VHSEffects.staticBurst();
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// =========================
// CURSOR EFFECTS
// =========================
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

  // Scale cursor on interactive elements
  const interactive = document.querySelectorAll('a, button, .album-card, .mood-box, .keyword');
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

// =========================
// INITIALIZE ALL EFFECTS
// =========================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize main VHS effects
  new VHSEffects();
  
  // Initialize parallax
  initParallax();
  
  // Initialize smooth scroll
  initSmoothScroll();
  
  // Initialize cursor effects
  initCursorEffects();
  
  // Random screen glitches
  setInterval(() => {
    if (Math.random() > 0.98) {
      VHSEffects.staticBurst();
    }
  }, 5000);

  console.log('/// VHS EFFECTS SYSTEM LOADED ///');
});

// Export for use in main.js
window.VHSEffects = VHSEffects;
