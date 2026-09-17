// ============================================================
// DATA — Contenido de los paneles modales
// ============================================================


const panelData = {
  
  'rsvp': {
    title: 'Confirma tu presencia',
    content: `
      <p class="panel-text">Acompáñanos en esta noche tan especial. Confirma tu asistencia antes del 20 de enero.</p>
      <form class="rsvp-form" id="rsvp-form">
        <label for="rsvp-name">Nombre completo</label>
        <input type="text" id="rsvp-name" placeholder="Tu nombre" required>

        <label for="rsvp-message">Mensaje (opcional)</label>
        <textarea id="rsvp-message" rows="2" placeholder="Déjanos un mensaje..."></textarea>
        
        <button type="submit" class="panel-action-btn" id="rsvp-submit-btn">
          💌 Enviar confirmación
        </button>
        <div id="rsvp-status" style="margin-top: 10px; font-size: 14px; text-align: center; display: none;"></div>
      </form>
    `
  },
  'location': {
    title: 'Local de la Fiesta',
    content: `
      <p class="panel-text">El evento se llevará a cabo en el Club de Suboficiales.</p>
      <div class="location-map">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d778.5436650651255!2d-75.51482223297664!3d10.452174018464808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8ef62545650955c1%3A0xf82cfbd931505b17!2sClub%20Naval%20de%20Suboficiales!5e0!3m2!1ses!2sco!4v1786597039696!5m2!1ses!2sco" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
      </div>
      <p class="panel-text"><strong>Dirección:</strong>Cl. 71, Cartagena de Indias, Bolívar</p>
      <button class="panel-action-btn panel-action-btn--gold" onclick="window.open('https://www.google.com/maps?q=10.452174,-75.514822','_blank')">
        Ver en mapa
      </button>
    `
  },
  'dress-code': {
    title: 'Código de Vestimenta',
    content: `
      <p class="panel-text">Una gala de invierno exige elegancia y sofisticación. Inspírate en los tonos de la noche.
      </p> <p class="panel-text">Colores no permitidos:</p>
      <div class="dress-code-visual">
        <div class="dress-swatch dress-swatch--emerald" title="Esmeralda"></div>
        <div class="dress-swatch dress-swatch--gold" title="Oro"></div>
        <div class="dress-swatch dress-swatch--cream" title="Crema"></div>
      </div>
      <ul class="panel-list">
        <li><strong>Caballeros:</strong> Esmoquin o traje oscuro con corbata o pajarita</li>
        <li><strong>Damas:</strong> Vestido de gala largo o cocktail</li>
        <li><strong>Colores sugeridos:</strong> Esmeralda, oro, plata, marfil, burdeos</li>
        <li>Zapatos de vestir, brillo y accesorios elegantes</li>
      </ul>
      <button class="panel-action-btn" onclick="alert('¡Nos vemos en la gala! ✨')">Ver inspiración</button>

    `
  },
  'gifts': {
    title: 'Sugerencias de Regalo',
    content: `
      <p class="panel-text">Tu presencia es el mejor regalo, pero si deseas obsequiarnos algo, aquí tienes algunas ideas.</p>
      <ul class="panel-list">
        <li>Lluvia de sobres</li>
        
      </ul>
      <button class="panel-action-btn panel-action-btn--gold" onclick="alert('¡Gracias por tu generosidad! 💚')">Ver lista de deseos</button>
    `
  },
  'party-site': {
    title: 'Sitio de la Fiesta',
    content: `
      <p class="panel-text">Explora nuestro sitio web oficial para más detalles y sorpresas.</p>
      <ul class="panel-list">
        <li>Fotos y recuerdos de la celebración</li>
        <li>Playlist de la gala</li>
        <li>Mensajes y dedicatorias</li>
        <li>Galería de momentos especiales</li>
      </ul>
      <button class="panel-action-btn" onclick="window.open('https://valentinaxv.com','_blank')">
        Visitar sitio oficial
      </button>
    `
  }
  
};