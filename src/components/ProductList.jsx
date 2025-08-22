import { useCart } from '../context/CartContext';

const ProductList = () => {
  const { addToCart } = useCart();
  
  // Пример данных товаров
  const products = [
    { id: 1, name: 'Смартфон XYZ', price: 29999, description: 'Мощный смартфон с отличной камерой' },
    { id: 2, name: 'Ноутбут ABC', price: 74999, description: 'Производительный ноутбук для работы и игр' },
    { id: 3, name: 'Наушники DEF', price: 5999, description: 'Беспроводные наушники с шумоподавлением' },
    { id: 4, name: 'Умные часы GHI', price: 12999, description: 'Фитнес-трекер с множеством функций' },
  ]

  return (
    <div className="product-grid">
      {products.map(product => (
        <div key={product.id} className="product-card">
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <div className="product-footer">
            <span className="price">{product.price}₽</span>
            <button 
              onClick={() => addToCart(product)}
              className="add-to-cart-btn"
            >
              В корзину
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default ProductList