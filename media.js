(() => {
  const root = document.querySelector('#app');
  const base = '';
  const media = {
    1: `<h2>Piezas y videos</h2><div class="extra-stack"><img class="feature-piece" src="${base}nook-campana-3.jpg" alt="Pieza adicional de campaña Nook On" loading="lazy"><div class="video-grid"><video controls playsinline preload="metadata" poster="${base}nook-campana-3.jpg" src="${base}nook-whatsapp-1.mp4"></video><video controls playsinline preload="metadata" poster="${base}nook-campana-2-clean.jpg" src="${base}nook-whatsapp-2.mp4"></video></div><video controls playsinline preload="metadata" src="${base}nook-video.mp4"></video></div><a class="extra-link" href="${base}nook-presentacion.pdf" target="_blank" rel="noopener">VER PRESENTACIÓN COMPLETA (PDF) ↗</a>`,
    2: `<h2>Experiencia interactiva</h2><iframe class="dkms-frame" title="Banco de Días DKMS — prototipo navegable" src="${base}dkms.html" loading="eager"></iframe><a class="extra-link" href="${base}dkms.html" target="_blank" rel="noopener">ABRIR PROTOTIPO EN PANTALLA COMPLETA ↗</a>`,
    4: `<h2>Video del proyecto</h2><video controls playsinline preload="metadata" poster="${base}lujo-logo.jpg" src="${base}lujo-video-new.mp4"></video><a class="extra-link" href="https://www.instagram.com/lujocotidiano/" target="_blank" rel="noopener">VER INSTAGRAM DEL PROYECTO ↗</a>`,
    5: `<h2>Presentación del proyecto</h2><a class="extra-link" href="${base}starbucks-presentacion.pdf" target="_blank" rel="noopener">VER PRESENTACIÓN COMPLETA (PDF) ↗</a>`
  };
  function addMedia(){
    const n = Number((location.hash.match(/^#project-(\d+)$/)||[])[1]);
    const detail=root.querySelector('.detail');
    if(!detail || !media[n] || detail.querySelector('.extra-media')) return;
    const section=document.createElement('section'); section.className='extra-media'; section.innerHTML=media[n];
    detail.querySelector('.links').before(section);
  }
  window.addEventListener('hashchange',addMedia); addMedia();
})();