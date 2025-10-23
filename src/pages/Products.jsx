import ProductList from "../components/ProductList";

export default function Products({ addToCart }) {
  return (
    <div className="page">
      <h1>Productos</h1>
      <ProductList addToCart={addToCart} />
    </div>
  );
}