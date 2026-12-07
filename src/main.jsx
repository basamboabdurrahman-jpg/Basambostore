import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { Page } from './beginning.jsx'
import { App } from './App.jsx'
import { Practice } from '../Works/App.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
    {/* <Practice/> */}
  </StrictMode>,
)
