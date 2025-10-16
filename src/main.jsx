import { StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

let fetchApi = fetch('api.json').then(res => res.json())
createRoot(document.getElementById('root')).render(
  
  <Suspense fallback="Loading">
      <App fetchApi={fetchApi} />
  </Suspense>
    
)
