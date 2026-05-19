/* ============================================
   JAVASCRIPT COMPARTIDO - js/script.js
   Funcionalidades:
     1. Menú hamburguesa (abrir/cerrar) - solo en index.html
     2. Cerrar menú al hacer clic en un enlace - solo en index.html
     3. Sombra del header al hacer scroll - ambas páginas
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================
  // MENÚ HAMBURGUESA
  // Solo se ejecuta si los elementos existen (index.html)
  // ============================================
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    const navLinks = document.querySelectorAll('.nav__link');

    // Abre/cierra el menú al hacer clic en el botón
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Cierra el menú al hacer clic en cualquier enlace
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // ============================================
  // HEADER CON SOMBRA AL HACER SCROLL
  // Funciona en ambas páginas
  // ============================================
  const header = document.querySelector('.header');

  if (header) {
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 100) {
        header.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
      } else {
        header.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
      }
    });
  }
});
