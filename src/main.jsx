import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles/theme-luzysabor.css'
import './styles/main.css'
import './styles/reset.css'
import './styles/index.css'

import { initViewportVars, fixExtraBottomGap } from './utils/viewportVars'

// inicializamos las vars de viewport
initViewportVars();
// opcional: ejecutar también fixExtraBottomGap ahora y en resize
fixExtraBottomGap();
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', fixExtraBottomGap);
  window.visualViewport.addEventListener('scroll', fixExtraBottomGap);
}
window.addEventListener('resize', fixExtraBottomGap);

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
