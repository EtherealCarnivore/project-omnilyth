import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// Cloudflare Pages serves each prerendered page at /route/, but routes are
// matched without the slash (layout, title and meta). Drop it before the router starts.
const { pathname, search, hash } = window.location;
if (pathname.length > 1 && pathname.endsWith('/')) {
  window.history.replaceState(window.history.state, '', (pathname.replace(/\/+$/, '') || '/').replace(/^\/+/, '/') + search + hash);
}

// creators.omnilyth.app (behind Cloudflare Access) shows only the creator
// portal; it has no route on the public site. In dev, add ?creator-portal.
const CreatorPortalPage = lazy(() => import('./pages/CreatorPortalPage'))
const isCreatorPortal =
  window.location.hostname === 'creators.omnilyth.app' ||
  (import.meta.env.DEV && new URLSearchParams(window.location.search).has('creator-portal'))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isCreatorPortal ? (
      <Suspense fallback={null}>
        <CreatorPortalPage />
      </Suspense>
    ) : (
      <App />
    )}
  </StrictMode>,
)
