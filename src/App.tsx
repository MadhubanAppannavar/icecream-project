import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>🍦 Dream Ice Cream</h1>

      <p>Fresh • Sweet • Delicious</p>

      <div className="cards">
        <div className="card">
          <h2>Chocolate</h2>
          <p>Rich chocolate flavor</p>
        </div>

        <div className="card">
          <h2>Vanilla</h2>
          <p>Classic creamy vanilla</p>
        </div>

        <div className="card">
          <h2>Strawberry</h2>
          <p>Fresh strawberry taste</p>
        </div>
      </div>

      <button>Order Now</button>
    </div>
  );
}

export default App;