document.addEventListener("DOMContentLoaded", () => {
  
  // 1. Animaciones al hacer scroll (Aparición gradual)
  const observerOptions = {
    threshold: 0.12
  };

  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in').forEach(el => fadeObserver.observe(el));


  // 2. Control activo de la Barra de Navegación (Nav) según la sección visible
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a');

  const navObserverOptions = {
    threshold: 0.4
  };

  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`nav a[href="#${entry.target.id}"]`);
        if (activeLink) activeLink.classList.add('active');
      }
    });
  }, navObserverOptions);

  sections.forEach(section => navObserver.observe(section));


  // 3. Simulación interactiva del reproductor de Audio (Botón de Play/Pausa)
  document.querySelectorAll('.play-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const svgPath = this.querySelector('path');
      const isPlaying = this.dataset.playing === '1';
      
      if (isPlaying) {
        // Cambiar icono a estado "Play" (Triángulo)
        svgPath.setAttribute('d', 'M1 1L13 8L1 15V1Z');
        this.dataset.playing = '0';
      } else {
        // Cambiar icono a estado "Pausa" (Dos barras paralelas)
        svgPath.setAttribute('d', 'M3 1h4v14H3zM10 1h4v14h-4z');
        this.dataset.playing = '1';
      }
    });
  });

});