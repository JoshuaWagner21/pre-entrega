export default function CartPage({ cart }) {
  if (cart.length === 0) {
    return <p>Tu carrito está vacío 🛍️</p>;
  }

  return (
    <div className="page">
      <h1>Tu Carrito</h1>
      {cart.map((item, index) => (
        <div key={index} className="cart-item">
          <img src={item.image} alt={item.title} />
          <p>{item.title}</p>
          <strong>${item.price}</strong>
        </div>
      ))}
    </div>
  );
}