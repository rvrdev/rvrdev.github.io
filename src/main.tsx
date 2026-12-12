import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { Root } from './Root'

const router = createBrowserRouter(
  [{
    element: <Root />,
    children: [
      { index: true, element: <App /> },
      // loaded on demand: the data table only ships to visitors who open the archive
      { path: 'archive', lazy: async () => ({ Component: (await import('./components/ArchivePage')).ArchivePage }) },
      { path: '*', element: <App /> },
    ],
  }],
  { basename: import.meta.env.BASE_URL },
)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
