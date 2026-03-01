import { useParams } from "react-router-dom";
import "./CategoryPage.css";

export default function CategoryPage() {
  const { categoryName } = useParams();

  const formattedName = categoryName
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());

  const products = Array(8).fill({
    title: "Sample Product",
    price: "$199",
    image: "https://via.placeholder.com/250"
  });

  return (
    <div className="category">

      {/* Header */}
      <div className="category__header">
        <h1>{formattedName}</h1>
        <span>Home / {formattedName}</span>
      </div>

      <div className="category__content">

        {/* Sidebar */}
        <aside className="category__sidebar">
          <h3>Filters</h3>
          <div className="filter-group">
            <label><input type="checkbox" /> Under $100</label>
            <label><input type="checkbox" /> $100 - $500</label>
            <label><input type="checkbox" /> Above $500</label>
          </div>
        </aside>

        {/* Products */}
        <div className="category__products">
          {products.map((product, index) => (
            <div className="product-card" key={index}>
              <img src={product.image} alt={product.title} />
              <h4>{product.title}</h4>
              <p>{product.price}</p>
              <button>Add To Cart</button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}