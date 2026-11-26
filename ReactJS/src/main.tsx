import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Loading from './components/Loading/Loading' 

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Loading/>
  </StrictMode>,
)
