import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { readWorkRoute, workHref } from './data/workNavigation'

const { pathname, hash, search } = window.location
const legacyRoute = readWorkRoute(hash.slice(1))

const legacyGallery = ['#gallery', '#/work/birthdays', '#/work/birthdays/'].includes(hash)

if (pathname === '/' && (legacyRoute.isWork || legacyGallery)) {
  window.location.replace(workHref(legacyRoute.category) + search)
} else {
  const root = document.getElementById('root')!
  const app = <StrictMode><App path={pathname} /></StrictMode>

  if (root.hasChildNodes()) {
    hydrateRoot(root, app)
  } else {
    createRoot(root).render(app)
  }
}
