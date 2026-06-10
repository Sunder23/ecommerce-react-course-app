import './App.css'
import { Routes, Route } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { AuthPage } from './pages/AuthPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { Navbar } from './components/Navbar'
import { ProductPage } from './pages/ProductPage'
import { AuthProvider } from './context/AuthContext'
import { CartProvider } from './context/CartContext'

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <div className="app">
          <Navbar />
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/auth' element={<AuthPage />} />
            <Route path='/checkout' element={<CheckoutPage />} />
            <Route path='/products/:id' element={<ProductPage />} />
          </Routes>
        </div>
      </CartProvider>
    </AuthProvider>
  )
}

export default App
