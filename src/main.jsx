import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { store } from './stateManagement/store'
import { Provider } from 'react-redux'

createRoot(document.getElementById('root')).render(
   <BrowserRouter>
  <StrictMode>
  <Provider store={store}>
    <Toaster position="top-center" duration={5000} reverseOrder={false} />
    <App />
  </Provider>
  </StrictMode>,
  </BrowserRouter>
)
