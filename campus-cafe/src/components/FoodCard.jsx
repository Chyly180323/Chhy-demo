import { Link } from "react-router";

function FoodCard({ item, onAddToCart }) {
  return (
    <div className="food-card">
      <div>
        <div className="food-icon">{item.icon}</div>
        <h3>{item.name}</h3>
        <p className="food-category">{item.category}</p>
        <p className="food-price">${item.price.toFixed(2)}</p>
        {!item.available && <span className="sold-out">Sold Out</span>}
      </div>

      <div className="card-actions">
        <Link to={`/menu/${item.id}`} className="btn btn-secondary">
          View details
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

export default FoodCard;
