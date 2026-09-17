// ============================================================
// APP — Lógica de interacción
// ============================================================

document.addEventListener('DOMContentLoaded', function() {
  'use strict';

  // --- EMAILJS CONFIGURACIÓN ---
  // ⚠️ REEMPLAZA ESTOS VALORES CON LOS TUYOS ⚠️
  const EMAILJS_CONFIG = {
    PUBLIC_KEY: 'TU_PUBLIC_KEY_AQUI',    // De EmailJS Dashboard
    SERVICE_ID: 'TU_SERVICE_ID_AQUI',     // De Email Services
    TEMPLATE_ID: 'TU_TEMPLATE_ID_AQUI'    // De Email Templates
  };

  // --- Elementos DOM ---
  const introVideo = document.getElementById('intro-video');
  const introVideoElement = document.getElementById('intro-video-element');
  const skipIntro = document.getElementById('skip-intro');
  const envelopeScreen = document.getElementById('envelope-screen');
  const envelopeWrapper = document.getElementById('envelope-wrapper');
  const waxSeal = document.getElementById('wax-seal');
  const mainInvitation = document.getElementById('main-invitation');
  const ballroomBg = document.getElementById('global-ballroom-bg');
  const panelOverlay = document.getElementById('panel-overlay');
  const panelContainer = document.getElementById('panel-container');
  const floralParticles = document.getElementById('floral-particles');

  // --- Estado ---
  let isOpen = false;
  let isPanelOpen = false;
  let introFinished = false;

  // --- Generar flores decorativas ---
  function createFloralParticles() {
    if (!floralParticles) return;
    const flowers = ['🌸', '🌹', '🌺', '🌷', '🌿', '🌻', '🌼'];
    for (let i = 0; i < 20; i++) {
      const particle = document.createElement('div');
      particle.className = 'floral-particle';
      particle.textContent = flowers[Math.floor(Math.random() * flowers.length)];
      particle.style.left = Math.random() * 100 + '%';
      particle.style.fontSize = (Math.random() * 1.2 + 1) + 'rem';
      particle.style.opacity = (Math.random() * 0.4 + 0.2);
      particle.style.animationDuration = (Math.random() * 15 + 20) + 's';
      particle.style.animationDelay = (Math.random() * 15) + 's';
      floralParticles.appendChild(particle);
    }
  }
  createFloralParticles();

  // --- Finalizar intro y mostrar sobre ---
  function finishIntro() {
    if (introFinished) return;
    introFinished = true;
    if (introVideo) introVideo.classList.add('hidden');
    setTimeout(() => {
      if (envelopeScreen) envelopeScreen.classList.remove('hidden');
    }, 200);
  }

  // --- Evento: video termina ---
  if (introVideoElement) {
    introVideoElement.addEventListener('ended', finishIntro);
    // Fallback: si el video no carga, mostrar después de 6 segundos
    setTimeout(finishIntro, 6000);
  } else {
    // Si no hay video, finalizar intro inmediatamente
    setTimeout(finishIntro, 1000);
  }

  // --- Botón skip ---
  if (skipIntro) {
    skipIntro.addEventListener('click', finishIntro);
  }

  // --- Abrir el sobre ---
  function openEnvelope() {
    if (isOpen) return;
    if (!introFinished) return;
    isOpen = true;

    if (envelopeWrapper) envelopeWrapper.classList.add('opening');

    setTimeout(() => {
      if (envelopeScreen) envelopeScreen.classList.add('hidden');
      if (ballroomBg) ballroomBg.classList.add('visible');
      if (mainInvitation) mainInvitation.classList.add('visible');
    }, 800);
  }

  // --- Eventos del sobre ---
  if (waxSeal) {
    waxSeal.addEventListener('click', openEnvelope);
  }
  if (envelopeWrapper) {
    envelopeWrapper.addEventListener('click', function(e) {
      if (e.target !== waxSeal && introFinished) openEnvelope();
    });
    envelopeWrapper.addEventListener('keydown', function(e) {
      if ((e.key === 'Enter' || e.key === ' ') && introFinished) {
        e.preventDefault();
        openEnvelope();
      }
    });
  }

  // --- Enviar confirmación con EmailJS ---
  async function sendRSVP(name, guests, message) {
    const status = document.getElementById('rsvp-status');
    
    try {
      // Verificar que EmailJS esté cargado
      if (typeof emailjs === 'undefined') {
        throw new Error('EmailJS no está cargado. Verifica tu conexión a internet.');
      }

      // Inicializar EmailJS si no está inicializado
      if (!emailjs._initialized) {
        emailjs.init(EMAILJS_CONFIG.PUBLIC_KEY);
        emailjs._initialized = true;
      }

      const templateParams = {
        nombre: name,
        acompañantes: guests,
        mensaje: message || 'Sin mensaje adicional'
      };

      const response = await emailjs.send(
        EMAILJS_CONFIG.SERVICE_ID,
        EMAILJS_CONFIG.TEMPLATE_ID,
        templateParams
      );

      console.log('✅ Correo enviado:', response);
      return { success: true };
      
    } catch (error) {
      console.error('❌ Error al enviar correo:', error);
      return { success: false, error: error.message };
    }
  }

  // --- Configurar formulario RSVP ---
  function setupRSVPForm() {
    const form = document.getElementById('rsvp-form');
    if (!form) return;
    
    const btn = document.getElementById('rsvp-submit-btn');
    const status = document.getElementById('rsvp-status');
    
    // Evitar duplicar eventos
    form._listenerAdded = true;
    
    form.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const name = document.getElementById('rsvp-name').value.trim();
      const guests = document.getElementById('rsvp-guests').value;
      const message = document.getElementById('rsvp-message').value.trim();
      
      if (!name) {
        if (status) {
          status.style.display = 'block';
          status.style.color = '#c0392b';
          status.textContent = '⚠️ Por favor, ingresa tu nombre';
        }
        return;
      }
      
      // Deshabilitar botón
      if (btn) {
        btn.disabled = true;
        btn.textContent = '⏳ Enviando...';
      }
      
      if (status) {
        status.style.display = 'block';
        status.style.color = '#1a6b52';
        status.textContent = '📧 Enviando confirmación...';
      }
      
      const result = await sendRSVP(name, guests, message);
      
      if (result.success) {
        if (status) {
          status.style.color = '#1a6b52';
          status.textContent = '✅ ¡Confirmación enviada exitosamente! 💚';
        }
        if (btn) btn.textContent = '✅ Enviado';
        
        alert(`¡Gracias ${name}! Tu confirmación ha sido enviada exitosamente. 💚\n\nTe esperamos en la Gala de Invierno. ✨`);
        
        form.reset();
        
        setTimeout(() => {
          closePanel();
        }, 2000);
        
      } else {
        if (status) {
          status.style.color = '#c0392b';
          status.textContent = '❌ Error al enviar. Verifica tu conexión e intenta de nuevo.';
        }
        if (btn) {
          btn.disabled = false;
          btn.textContent = '💌 Enviar confirmación';
        }
      }
    });
  }

  // --- Abrir panel modal ---
  function openPanel(panelId) {
    if (isPanelOpen) return;
    if (typeof panelData === 'undefined') {
      console.error('panelData no está definido. Verifica que data.js esté cargado.');
      return;
    }
    
    const data = panelData[panelId];
    if (!data) {
      console.error(`Panel "${panelId}" no encontrado.`);
      return;
    }

    isPanelOpen = true;
    if (!panelContainer) return;
    
    panelContainer.innerHTML = '';
    const panel = document.createElement('div');
    panel.className = 'panel';
    if (panelId === 'gifts') panel.classList.add('panel--gifts');

    const backBtn = document.createElement('button');
    backBtn.className = 'back-btn';
    backBtn.setAttribute('aria-label', 'Cerrar panel');
    backBtn.innerHTML = `<svg viewBox="0 0 24 24"><polyline points="15 18 9 12 15 6"/></svg>`;
    backBtn.addEventListener('click', closePanel);

    const contentDiv = document.createElement('div');
    contentDiv.className = 'panel__content';
    contentDiv.innerHTML = `
      <h2 class="panel-title">${data.title}</h2>
      ${data.content}
    `;

    panel.appendChild(backBtn);
    panel.appendChild(contentDiv);
    panelContainer.appendChild(panel);

    if (panelOverlay) panelOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Configurar formulario después de renderizar
    setTimeout(setupRSVPForm, 100);
  }

  // --- Cerrar panel ---
  function closePanel() {
    if (!isPanelOpen) return;
    isPanelOpen = false;
    if (panelOverlay) panelOverlay.classList.remove('active');
    document.body.style.overflow = '';
    setTimeout(() => {
      if (panelContainer) panelContainer.innerHTML = '';
    }, 400);
  }

  // --- Eventos de los botones ---
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const panelId = this.dataset.panel;
      if (panelId) openPanel(panelId);
    });
  });

  // --- Cerrar panel con ESC ---
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && isPanelOpen) closePanel();
  });

  // --- Cerrar panel al hacer clic fuera ---
  if (panelOverlay) {
    panelOverlay.addEventListener('click', function(e) {
      if (e.target === this) closePanel();
    });
  }

  // --- Ocultar el sobre inicialmente ---
  if (envelopeScreen) {
    envelopeScreen.classList.add('hidden');
    envelopeScreen.style.display = 'flex';
  }

  console.log('✨ Invitación Valentina — Gala de Invierno cargada correctamente.');
  console.log('📧 EmailJS configurado para envío de confirmaciones.');
});