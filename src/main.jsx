import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { Toaster } from 'react-hot-toast'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Toaster
      position="top-center"
      toastOptions={{
        style: {
          background: "#1a1a1a",
          color: "#88c0d0",
          fontFamily: "Poppins, sans-serif",
          border: "1px solid #444",
        },
        success: {
          iconTheme: {
            primary: "#00ffcc",
            secondary: "#000",
          },
        },
      }}
    />
  </StrictMode>,
)
