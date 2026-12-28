import { useState } from "react";
import { menu } from "../data/menu";
import FoodCard from "../components/FoodCard";

function Menu({ onAddToCart }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMenu = menu.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div>
      <h1>Our Menu</h1>
      <input
        type="text"
        className="search-bar"
        placeholder="Search food or drink..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {filteredMenu.length === 0 ? (
        <div className="status-box">
          <p>No food found</p>
        </div>
      ) : (
        <div className="menu-grid">
          {filteredMenu.map((item) => (
            <FoodCard key={item.id} item={item} onAddToCart={onAddToCart} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Menu;
