function CartModal({ cart, closeCart, removeFromCart }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>My Cart</h2>

        {cart.length === 0 && <p>Cart is empty</p>}

        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <img
              src={item.image}
              alt={item.title}
              className="cart-image"
            />
            <div className="cart-details">
              <h3>{item.title}</h3>
              <p>Rs. {item.price}</p>
              <button
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <button className="close-btn" onClick={closeCart}>
          Close
        </button>
      </div>
    </div>
  );
}

export default CartModal;