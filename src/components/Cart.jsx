import { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Cart = () => {
  const { cartItems, clearCart } = useContext(CartContext);

  //вычисление общей стоимости
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    //логика оформления заказа
    alert(`Заказ на сумму ${totalPrice.toFixed(2)}₽ оформлен!`);
    clearCart();
  };

  return (
    <div className="cart-page">
      <h2>Корзина</h2>
      {cartItems.length === 0 ? (
        <p>Ваша корзина пуста</p>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <h3>{item.name}</h3>
                <p>
                  {item.quantity} × {item.price}₽
                </p>
              </div>
            ))}
          </div>
          <div className="cart-total">
            <strong>Итого: {totalPrice.toFixed(2)}₽</strong>
          </div>
          <button onClick={handleCheckout} className="checkout-btn">
            Оформить заказ
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;