import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Hola from './assets/hola.jsx'
import Segundo2 from './assets/segundo2.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Hola />
    <App />
    <Segundo />
    <Tercer />
    <Hola2 />
    <Segundo2 />
    <Tercer2 />
  </StrictMode>,
)
