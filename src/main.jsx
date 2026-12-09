import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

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
