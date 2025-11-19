document.addEventListener('DOMContentLoaded', () => {
  // --- Header Scroll Effect ---
  const header = document.querySelector('header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scroll');
    } else {
      header.classList.remove('scroll');
    }
  });

  // --- Lightbox Functionality ---
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTriggers = document.querySelectorAll('.card img[data-full]');

  function openLightbox(element) {
    const fullSrc = element.getAttribute('data-full');
    lightboxImg.src = fullSrc;
    lightbox.classList.add('active');
  }

  lightboxTriggers.forEach((img) => {
    img.addEventListener('click', () => openLightbox(img));
  });

  lightbox.addEventListener('click', () => {
    lightbox.classList.remove('active');
    lightboxImg.src = '';
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      lightbox.classList.remove('active');
      lightboxImg.src = '';
    }
  });

  // --- Slider con botones ---
  const imagenes = document.querySelectorAll(".slider ul li");
  let indiceActual = 0;

  function mostrarImagen(indice) {
    imagenes.forEach((img, i) => {
      img.style.display = i === indice ? "block" : "none";
    });
  }

  const btnAnterior = document.getElementById("anterior");
  const btnSiguiente = document.getElementById("siguiente");

  if (btnAnterior && btnSiguiente && imagenes.length > 0) {
    btnAnterior.addEventListener("click", function() {
      indiceActual = (indiceActual > 0) ? indiceActual - 1 : imagenes.length - 1;
      mostrarImagen(indiceActual);
    });

    btnSiguiente.addEventListener("click", function() {
      indiceActual = (indiceActual < imagenes.length - 1) ? indiceActual + 1 : 0;
      mostrarImagen(indiceActual);
    });

    mostrarImagen(indiceActual);
  }

  // --- Validación de formulario ---
  const contactForm = document.querySelector('#contacto form');

  function validarFormulario(event) {
    event.preventDefault();

    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefono = document.getElementById('telefono').value.trim();

    if (nombre === '') {
      alert('El campo de nombre no puede estar vacío');
      return;
    }
    if (email === '') {
      alert('El campo de email no puede estar vacío');
      return;
    }
    if (telefono === '') {
      alert('El campo de teléfono no puede estar vacío');
      return;
    }

    // Convertir el número a entero
    const numTel = parseInt(telefono);

    // Validar rango colombiano
    if (isNaN(numTel) || numTel < 3000000000 || numTel > 3999999999) {
      alert(
        'El número debe ser un celular colombiano válido (10 dígitos que comienzan con 3).'
      );
      return;
    }

    alert('Formulario enviado correctamente');
  }

  if (contactForm) {
    contactForm.addEventListener('submit', validarFormulario);
  }
});
