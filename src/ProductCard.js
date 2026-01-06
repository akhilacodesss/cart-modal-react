function ProductCard({ product, addToCart }) {
  return (
    <>
    <div className="product-card">
      <img
        src={product.image}
        className="product-image"
        alt={product.title}
      />
      <h3>{product.title}</h3>
      <p>Rs. {product.price}</p>
      <button 
      className="add-btn"
      onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
    </>
  );
}

export default ProductCard;
