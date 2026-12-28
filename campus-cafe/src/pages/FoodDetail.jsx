import { Link, useParams } from "react-router";
import { menu } from "../data/menu";

function FoodDetail({ onAddToCart }) {
  const { id } = useParams();
  const item = menu.find((food) => food.id === Number(id));

  if (!item) {
    return (
      <div className="status-box">
        <h2>Item not found</h2>
        <p>We could not find the menu item you are looking for.</p>
        <Link to="/menu" className="btn btn-primary">
          Back to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="detail-card">
      <div className="detail-icon">{item.icon}</div>
      <h1>{item.name}</h1>
      <p className="food-category">{item.category}</p>
      <p className="food-price">${item.price.toFixed(2)}</p>

      {!item.available && <span className="sold-out">Sold Out</span>}

      <div className="detail-actions">
        <Link to="/menu" className="btn btn-secondary">
          Back to Menu
        </Link>
        <button
          className="btn btn-primary"
          disabled={!item.available}
          onClick={() => onAddToCart(item)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default FoodDetail;
