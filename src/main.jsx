import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@fontsource-variable/unbounded/wght.css'
import '@fontsource/literata/400.css'
import '@fontsource/literata/600.css'
import './styles/global.scss'
import App from './App.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import CartProvider from './cart/CartProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <CartProvider>
          <App />
        </CartProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
)
