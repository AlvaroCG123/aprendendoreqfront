import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider, Router} from 'react-router-dom'
import Convidados from './pages/Convidados.jsx'
import TelaAleatoria from './pages/TelaAleatoria.jsx'

const router = createBrowserRouter([
  {
    element: < App/>,
    children:[
      {
        path: "/",
        element: <Convidados/>
      },
      {
        path: "/aleatoria",
        element: <TelaAleatoria/>
      }
    ]
  }
])


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
