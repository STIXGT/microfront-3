import { useState } from "react";

interface Product {
  id: number;
  name: string;
  price: number;
}

export function UseProductList() {
  const [products, setProducts] = useState<Product[]>([]);

  const updateProducts = (next: any) => {
    setProducts((prev) => [...prev, next]);
  };

  return { products, updateProducts };
}
