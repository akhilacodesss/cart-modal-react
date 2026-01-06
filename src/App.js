import Navbar from "./Navbar";
import ProductCard from "./ProductCard";
import { useState, useEffect } from "react";
import CartModal from "./CartModal";
import "./App.css";


function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);

//fetching API
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then(res => res.json())
      //holding API data
      .then(data => setProducts(data));
  }, []);

// adding to cart
  function addToCart(product) {
    const alreadyAdded = cart.some(item => item.id === product.id);

    if (alreadyAdded) {
      //alerting
      alert("Item already added to the cart");
    } else {
      setCart([...cart, product]);
    }
  }

// removing from cart
 function removeFromCart(id) {
  setCart(cart.filter(item => item.id !== id));
}

return (
  <>
    <Navbar
      cartCount={cart.length}
      openCart={() => setShowCart(true)}
    />

    {showCart && (
      <CartModal
        cart={cart}
        closeCart={() => setShowCart(false)}
        removeFromCart={removeFromCart}
      />
    )}

    <div className="app">
      <h2 className="heading">Products</h2>
      <div className="product-container">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            addToCart={addToCart}
          />
        ))}
      </div>
    </div>
  </>
);

}

export default App;
