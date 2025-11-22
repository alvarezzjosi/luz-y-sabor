// src/utils/viewportVars.js
// Ejecuta esto al inicio para mantener variables CSS que responden
// cuando los navegadores móviles muestran/ocultan sus barras (Chrome/Safari).
export function initViewportVars() {
  const setVars = () => {
    // --vh para reemplazar 100vh de forma confiable
    const vh = window.innerHeight * 0.01;
    document.documentElement.style.setProperty('--vh', `${vh}px`);

    // --page-bottom para compensar la barra inferior dinámica
    const vv = window.visualViewport;
    if (vv) {
      const heightDiff = Math.max(0, Math.round(window.innerHeight - vv.height));
      const baseBottom = 22; // el bottom que usabas por defecto
      document.documentElement.style.setProperty('--page-bottom', `${baseBottom + heightDiff}px`);
    } else {
      document.documentElement.style.setProperty('--page-bottom', `22px`);
    }
  };

  // actualiza al cargar
  setVars();

  // listeners robustos
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', setVars);
    window.visualViewport.addEventListener('scroll', setVars);
  }
  window.addEventListener('resize', setVars);

  // devolvemos una función de limpieza por si la necesitás
  return function cleanup() {
    if (window.visualViewport) {
      window.visualViewport.removeEventListener('resize', setVars);
      window.visualViewport.removeEventListener('scroll', setVars);
    }
    window.removeEventListener('resize', setVars);
  };
}

// Opcional: pequeña función fallback para detectar gaps extra
export function fixExtraBottomGap() {
  const docH = document.documentElement.scrollHeight;
  const winH = window.innerHeight;
  const excess = docH - winH;
  if (excess > 100) {
    // añade un padding bottom seguro (se puede ajustar)
    document.body.style.paddingBottom = `calc(env(safe-area-inset-bottom, 0px) + 8px)`;
  } else {
    document.body.style.paddingBottom = '';
  }
}
