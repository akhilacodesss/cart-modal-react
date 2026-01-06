function Navbar({ cartCount, openCart }) {
  return (
    <div className="navbar">
      <h2 className="cart-items">Cart items: {cartCount}</h2>
      <button 
      className="cart-btn"
      onClick={openCart}>
        Cart ({cartCount})
      </button>
    </div>
  );
}

export default Navbar;

