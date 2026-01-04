import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ProductList from './components/ProductList'
import Dashboard from './pages/Dashboard'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <ProductList></ProductList> */}
     <Dashboard></Dashboard>
    </>
  )
}

export default App
