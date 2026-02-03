import "./ProductList.css";

type Product = {
  id: number | string;
  name: string;
  price: number;
};

const priceFormatter = new Intl.NumberFormat(undefined, {
  style: "currency",
  currency: "USD",
});

export default function ProductList({
  products,
  title = "Products",
}: {
  products: Product[];
  title?: string;
}) {
  return (
    <section className="pl-root" aria-label={title}>
      <header className="pl-header">
        <div>
          <h2 className="pl-title">{title}</h2>
          <p className="pl-subtitle">
            {products.length} {products.length === 1 ? "item" : "items"}
          </p>
        </div>
      </header>

      {products.length === 0 ? (
        <div className="pl-empty" role="status">
          <p className="pl-empty__title">No products yet</p>
          <p className="pl-empty__hint">Add products to see them listed here.</p>
        </div>
      ) : (
        <ul className="pl-grid">
          {products.map((product) => (
            <li className="pl-card" key={product.id}>
              <p className="pl-card__name">{product.name}</p>

              <div className="pl-card__footer">
                <span className="pl-card__price">
                  {priceFormatter.format(product.price)}
                </span>
                <span className="pl-card__id">#{product.id}</span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
