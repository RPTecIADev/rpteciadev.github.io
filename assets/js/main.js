/**
 * RPTecIADev - Script Principal da Landing Page
 * Efeitos interativos, Canvas de Circuitos, Terminal, Filtros e Simulador Seguro WhatsApp
 */

document.addEventListener('DOMContentLoaded', () => {
  initCircuitCanvas();
  initHeaderScroll();
  initMobileMenu();
  initTerminalTyping();
  initServiceTabs();
  initPortfolioFilters();
  initQuoteForm();
  initClipboardButtons();
});

/* ==========================================================================
   1. Canvas de Circuitos Interativos
   ========================================================================== */
function initCircuitCanvas() {
  const canvas = document.getElementById('circuit-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width, height;
  let particles = [];
  const particleCount = 45;
  const maxDistance = 140;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  window.addEventListener('resize', resize, { passive: true });
  resize();

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.7;
      this.vy = (Math.random() - 0.5) * 0.7;
      this.radius = Math.random() * 2 + 1.2;
      this.isPurple = Math.random() > 0.65;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.isPurple ? '#8b5cf6' : '#00ffff';
      ctx.shadowBlur = 8;
      ctx.shadowColor = this.isPurple ? '#8b5cf6' : '#00ffff';
      ctx.fill();
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      particles[i].update();
      particles[i].draw();

      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDistance) {
          const alpha = (1 - dist / maxDistance) * 0.28;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = particles[i].isPurple 
            ? `rgba(139, 92, 246, ${alpha})` 
            : `rgba(0, 255, 255, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

/* ==========================================================================
   2. Header Scroll & Efeito de Sombra
   ========================================================================== */
function initHeaderScroll() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }, { passive: true });
}

/* ==========================================================================
   3. Menu Mobile
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener('click', () => {
    navLinks.classList.toggle('mobile-open');
    const isOpen = navLinks.classList.contains('mobile-open');
    toggleBtn.innerHTML = isOpen ? '<i class=\"fa-solid fa-xmark\"></i>' : '<i class=\"fa-solid fa-bars\"></i>';
    toggleBtn.setAttribute('aria-expanded', isOpen);
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('mobile-open');
      toggleBtn.innerHTML = '<i class=\"fa-solid fa-bars\"></i>';
    });
  });
}

/* ==========================================================================
   4. Terminal Interativo com Efeito de Digitação
   ========================================================================== */
function initTerminalTyping() {
  const typingElement = document.getElementById('typing-text');
  if (!typingElement) return;

  const commands = [
    'rptec --status: Pronto para reparos e desenvolvimento.',
    'diagnostico: Consoles PS4, Xbox One, Switch & PCBs.',
    'frontend-stack: HTML, CSS, JavaScript, IA e APIs.',
    'seguranca: Protegido contra fraudes digitais.'
  ];

  let cmdIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeStep() {
    const currentCmd = commands[cmdIndex];

    if (!isDeleting) {
      typingElement.textContent = currentCmd.substring(0, charIndex + 1);
      charIndex++;

      if (charIndex === currentCmd.length) {
        isDeleting = true;
        setTimeout(typeStep, 2200);
        return;
      }
      setTimeout(typeStep, 50);
    } else {
      typingElement.textContent = currentCmd.substring(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        isDeleting = false;
        cmdIndex = (cmdIndex + 1) % commands.length;
        setTimeout(typeStep, 450);
        return;
      }
      setTimeout(typeStep, 25);
    }
  }

  typeStep();
}

/* ==========================================================================
   5. Alternador de Abas de Serviços (Eletrônica vs Dev & IA)
   ========================================================================== */
function initServiceTabs() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');

      tabButtons.forEach(b => {
        b.classList.remove('active-eletronica', 'active-dev');
      });

      if (targetTab === 'eletronica') {
        btn.classList.add('active-eletronica');
      } else {
        btn.classList.add('active-dev');
      }

      tabPanes.forEach(pane => {
        pane.classList.remove('active');
        if (pane.id === `tab-${targetTab}`) {
          pane.classList.add('active');
        }
      });
    });
  });
}

/* ==========================================================================
   6. Filtros Dinâmicos do Portfólio
   ========================================================================== */
function initPortfolioFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      portfolioCards.forEach(card => {
        const category = card.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          card.style.display = 'flex';
          card.style.opacity = '0';
          setTimeout(() => {
            card.style.opacity = '1';
          }, 40);
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* ==========================================================================
   7. Sanitização de Entrada & Simulador Seguro de WhatsApp
   ========================================================================== */
function sanitizeText(input) {
  if (!input) return '';
  return input
    .replace(/[<>]/g, '') // remove caracteres que podem tentar injeção
    .trim()
    .slice(0, 350); // limita tamanho para evitar ataques de payload
}

function initQuoteForm() {
  const form = document.getElementById('quote-generator-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('client-name');
    const serviceSelect = document.getElementById('service-type');
    const detailsInput = document.getElementById('service-details');
    const urgencySelect = document.getElementById('service-urgency');
    const consentCheck = document.getElementById('security-consent-check');

    if (!consentCheck || !consentCheck.checked) {
      showSecurityToast('Por favor, marque a caixa confirmando a verificação de segurança.', 'warning');
      return;
    }

    const clientName = sanitizeText(nameInput.value);
    const serviceType = sanitizeText(serviceSelect.value);
    const serviceDetails = sanitizeText(detailsInput.value);
    const urgency = sanitizeText(urgencySelect.value);

    if (!clientName || !serviceType) {
      showSecurityToast('Preencha ao menos seu nome e o serviço desejado.', 'warning');
      return;
    }

    // Montagem segura da mensagem para o WhatsApp oficial do Rafael
    let message = `Olá, Rafael (RPTecIADev)!%0A`;
    message += `Meu nome é *${encodeURIComponent(clientName)}* e vim através da sua Landing Page.%0A%0A`;
    message += `*Serviço Desejado:* ${encodeURIComponent(serviceType)}%0A`;
    if (serviceDetails) {
      message += `*Equipamento / Ideia do Projeto:* ${encodeURIComponent(serviceDetails)}%0A`;
    }
    if (urgency) {
      message += `*Previsão / Urgência:* ${encodeURIComponent(urgency)}%0A`;
    }
    message += `%0APoderia me passar uma estimativa e próximos passos?`;

    const whatsappUrl = `https://api.whatsapp.com/send?phone=5511965941297&text=${message}`;

    // Abertura segura sem vulnerabilidade de tabnabbing
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');

    showSecurityToast('Redirecionando para o canal oficial verificado do WhatsApp!', 'success');
  });
}

/* ==========================================================================
   8. Copiar Chave PIX e E-mail com Feedback Visual Seguro
   ========================================================================== */
function initClipboardButtons() {
  const copyPixBtn = document.getElementById('btn-copy-pix');
  const copyMailBtn = document.getElementById('btn-copy-mail');

  if (copyPixBtn) {
    copyPixBtn.addEventListener('click', () => {
      const pixKey = 'rpteciadev@gmail.com';
      copyToClipboard(pixKey, 'Chave PIX oficial copiada: rpteciadev@gmail.com');
    });
  }

  if (copyMailBtn) {
    copyMailBtn.addEventListener('click', () => {
      const email = 'rpteciadev@gmail.com';
      copyToClipboard(email, 'E-mail oficial copiado: rpteciadev@gmail.com');
    });
  }
}

function copyToClipboard(text, successMessage) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => {
      showSecurityToast(successMessage, 'success');
    }).catch(() => {
      fallbackCopy(text, successMessage);
    });
  } else {
    fallbackCopy(text, successMessage);
  }
}

function fallbackCopy(text, successMessage) {
  const textArea = document.createElement('textarea');
  textArea.value = text;
  textArea.style.position = 'fixed';
  textArea.style.opacity = '0';
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();
  try {
    document.execCommand('copy');
    showSecurityToast(successMessage, 'success');
  } catch (err) {
    showSecurityToast('Não foi possível copiar automaticamente.', 'warning');
  }
  document.body.removeChild(textArea);
}

/* ==========================================================================
   9. Toast de Notificação Segura
   ========================================================================== */
let toastTimeout;
function showSecurityToast(message, type = 'success') {
  let toast = document.getElementById('security-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'security-toast';
    document.body.appendChild(toast);
  }

  const icon = type === 'success' 
    ? '<i class=\"fa-solid fa-circle-check\" style=\"color:#25d366;\"></i>' 
    : '<i class=\"fa-solid fa-triangle-exclamation\" style=\"color:#f59e0b;\"></i>';

  toast.innerHTML = `${icon} <span>${message}</span>`;
  toast.classList.add('show');

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.remove('show');
  }, 4200);
}
