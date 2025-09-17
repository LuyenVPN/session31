import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import { RouterProvider } from 'react-router-dom';
import { routers } from './router/Router';

export default function App() {
  return (
    <div>
       <RouterProvider router={routers}></RouterProvider>
    </div>
  )
}
