import ReactDOM from "react-dom/client";

import "./index.css";

import ProductList from "./components/ProductList";

const demoProducts = [
  { id: 101, name: "Wireless Mouse", price: 19.99 },
  { id: 102, name: "Mechanical Keyboard", price: 89.5 },
  { id: 103, name: "USB-C Hub", price: 29.0 },
  { id: 104, name: "Noise Cancelling Headphones", price: 149.99 },
];

const App = () => (
  <div className="container">
    <div className="app-shell">
      <div className="app-shell__header">
        <div>
          <div className="app-shell__title">app-03</div>
          <div className="app-shell__meta">react-19 • Product list</div>
        </div>
        <span className="app-shell__badge">remote</span>
      </div>

      <div className="app-shell__content">
        <ProductList products={demoProducts} />
      </div>
    </div>
  </div>
);

const root = ReactDOM.createRoot(document.getElementById("app") as HTMLElement);

root.render(<App />);
