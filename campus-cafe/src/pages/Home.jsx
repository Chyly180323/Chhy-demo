import { useNavigate } from "react-router";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="hero">
      <h1>Welcome to Campus Café ☕</h1>
      <p>
        Skip the lunch queue! Browse our fresh food and drinks, check what is
        available, and place your order before you arrive at the counter.
      </p>
      <button className="btn btn-primary" onClick={() => navigate("/menu")}>
        Order Now
      </button>
    </div>
  );
}

export default Home;
