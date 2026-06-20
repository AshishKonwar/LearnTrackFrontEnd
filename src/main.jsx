import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import { RouterProvider } from 'react-router-dom'
import { router } from './router/index.jsx'

import {
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";

const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider
    client={queryClient}
  >
    {/* <App /> */}
        <RouterProvider router={router} />
  </QueryClientProvider>
  </StrictMode>,
)
