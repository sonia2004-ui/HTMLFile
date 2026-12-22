const App = () => {

  const product = {
    name: "Laptop",
    price: 50000,
    category: "Electronics",
    brand: "Dell"
  };

  return (
    <div>
      <h1>Product Details</h1>

      <p>Name: {product.name}</p>
      <p>Price: {product.price}</p>
      <p>Category: {product.category}</p>
      <p>Brand: {product.brand}</p>
    </div>
  );
};

export default App;