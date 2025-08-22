import { useContext } from 'react'
import { CartContext } from './context/CartContext'
import { ThemeContext } from './context/ThemeContext'
import ThemeToggle from './components/ThemeToggle'
import Cart from './components/Cart'
import ProductList from './components/ProductList'
import './App.css'

function App() {
  const { cartItems } = useContext(CartContext)
  const { isDarkMode } = useContext(ThemeContext)

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
      <header className="header">
        <h1>Магазин электроники</h1>
        <nav>
          <ul>
            <li><a href="#">Главная</a></li>
            <li><a href="#">Каталог</a></li>
            <li><a href="#">О нас</a></li>
            <li><a href="#">Контакты</a></li>
          </ul>
        </nav>
        <div className="header-controls">
          <ThemeToggle />
          <div className="cart-indicator">
            Корзина: {cartItems.reduce((total, item) => total + item.quantity, 0)} товаров
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="content-section">
          <h2>Популярные товары</h2>
          <ProductList />
        </div>
        
        <div className="sidebar">
          <Cart />
        </div>
      </main>

      <footer className="footer">
        <p>© Магазин электроники</p>
      </footer>
    </div>
  )
}

export default App