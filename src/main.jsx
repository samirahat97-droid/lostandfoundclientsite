import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { router } from './Routes/Routes.jsx'
import { RouterProvider } from 'react-router/dom'
import AuthProvider from './Authprovider/Authprovider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
   
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
    {/* <ToastContainer /> */}
   
   
  </StrictMode>,
)
