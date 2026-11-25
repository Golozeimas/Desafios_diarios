import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import PegandoUsuarios from './components/Axios'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <PegandoUsuarios/>
  </StrictMode>,
)
