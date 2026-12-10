import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/jetbrains-mono'
import './styles/index.css'
import WorkApp from './WorkApp'

const root = document.getElementById('root')!
const page = (
  <StrictMode>
    <WorkApp />
  </StrictMode>
)

if (root.hasChildNodes()) hydrateRoot(root, page)
else createRoot(root).render(page)
