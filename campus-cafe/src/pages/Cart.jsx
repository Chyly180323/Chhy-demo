import { useState } from "react";
import { Link } from "react-router";

function Cart({ cart, onIncreaseQty, onDecreaseQty, onRemoveItem, onClearCart }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [errors, setErrors] = useState({});
  const [submittedOrder, setSubmittedOrder] = useState(null);

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Name is required.";
    }

    if (!/^\d{9,10}$/.test(phone.trim())) {
      newErrors.phone = "Phone must be 9 to 10 digits.";
    }

    if (!pickupTime) {
      newErrors.pickupTime = "Please choose a pickup time.";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    setSubmittedOrder({
      name: name.trim(),
      pickupTime,
    });
    onClearCart();
  };

  // Check for successful order BEFORE checking for empty cart
  if (submittedOrder) {
    return (
      <div className="status-box success">
        <h2>Order Confirmed!</h2>
        <p>
          Thank you, {submittedOrder.name}! Your order will be ready at{" "}
          {submittedOrder.pickupTime}.
        </p>
        <Link to="/menu" className="btn btn-primary">
          Order More
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="status-box">
        <h2>Your cart is empty</h2>
        <p>Add some delicious food or drinks from the menu to get started.</p>
        <Link to="/menu" className="btn btn-primary">
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1>Your Cart</h1>

      <div className="cart-list">
        {cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <div className="cart-item-info">
              <span className="cart-item-icon">{item.icon}</span>
              <div>
                <strong>{item.name}</strong>
                <div className="food-category">${item.price.toFixed(2)} each</div>
              </div>
            </div>

            <div className="qty-controls">
              <button
                type="button"
                className="qty-btn"
                onClick={() => onDecreaseQty(item.id)}
              >
                −
              </button>
              <span>{item.qty}</span>
              <button
                type="button"
                className="qty-btn"
                onClick={() => onIncreaseQty(item.id)}
              >
                +
              </button>
            </div>

            <div className="cart-subtotal">
              ${(item.price * item.qty).toFixed(2)}
            </div>

            <button
              type="button"
              className="btn btn-danger"
              onClick={() => onRemoveItem(item.id)}
            >
              Remove
            </button>
          </div>
        ))}

        <div className="cart-total-box">Total: ${totalPrice.toFixed(2)}</div>
      </div>

      <form className="order-form" onSubmit={handleSubmit} noValidate>
        <h2>Place Your Order</h2>

        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name"
          />
          {errors.name && <p className="error-text">{errors.name}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 012345678"
          />
          {errors.phone && <p className="error-text">{errors.phone}</p>}
        </div>

        <div className="form-group">
          <label htmlFor="pickupTime">Pickup time</label>
          <select
            id="pickupTime"
            value={pickupTime}
            onChange={(e) => setPickupTime(e.target.value)}
          >
            <option value="">-- Select a time --</option>
            <option value="11:30">11:30</option>
            <option value="12:00">12:00</option>
            <option value="12:30">12:30</option>
          </select>
          {errors.pickupTime && <p className="error-text">{errors.pickupTime}</p>}
        </div>

        <button type="submit" className="btn btn-primary">
          Place Order
        </button>
      </form>
    </div>
  );
}

export default Cart;
