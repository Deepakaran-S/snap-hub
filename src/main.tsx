import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/archivo/standard.css'
import '@fontsource-variable/anek-tamil/standard.css'
import './index.css'
import { App } from './App'
import { StartPath } from './lib/router'

const root = document.getElementById('root')!
const path = location.pathname.replace(/(.)\/$/, '$1')
const app = <StrictMode><StartPath value={path}><App /></StartPath></StrictMode>

// Built pages arrive with their HTML ready. In dev the page starts empty.
if (root.childElementCount) hydrateRoot(root, app)
else createRoot(root).render(app)
