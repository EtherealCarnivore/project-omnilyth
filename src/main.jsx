import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// Cloudflare Pages serves each prerendered page at /route/, but routes are
// matched without the slash (layout, title and meta). Drop it before the router starts.
const { pathname, search, hash } = window.location;
if (pathname.length > 1 && pathname.endsWith('/')) {
  window.history.replaceState(window.history.state, '', (pathname.replace(/\/+$/, '') || '/').replace(/^\/+/, '/') + search + hash);
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
