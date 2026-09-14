"use client";

import { products } from "@/data/products";
import { useFilterStore } from "@/store/filterStore";

export default function Home() {
  const search = useFilterStore((state) => state.search);
  const category = useFilterStore((state) => state.category);
  const brand = useFilterStore((state) => state.brand);
  const minPrice = useFilterStore((state) => state.minPrice);
  const maxPrice = useFilterStore((state) => state.maxPrice);

  const setSearch = useFilterStore((state) => state.setSearch);
  const setCategory = useFilterStore((state) => state.setCategory);
  const setBrand = useFilterStore((state) => state.setBrand);
  const setMinPrice = useFilterStore((state) => state.setMinPrice);
  const setMaxPrice = useFilterStore((state) => state.setMaxPrice);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" ||
      product.category === category;

    const matchesBrand =
      brand === "All" ||
      product.brand === brand;

    const matchesPrice =
      product.price >= minPrice &&
      product.price <= maxPrice;

    return (
      matchesSearch &&
      matchesCategory &&
      matchesBrand &&
      matchesPrice
    );
  });

  return (
    <main>
      <h1>Product Store</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Categories</option>
        <option value="Electronics">Electronics</option>
        <option value="Shoes">Shoes</option>
        <option value="Clothing">Clothing</option>
      </select>

      <select
        value={brand}
        onChange={(e) => setBrand(e.target.value)}
      >
        <option value="All">All Brands</option>
        <option value="Apple">Apple</option>
        <option value="Dell">Dell</option>
        <option value="Samsung">Samsung</option>
        <option value="Nike">Nike</option>
        <option value="Adidas">Adidas</option>
        <option value="Levi's">Levi's</option>
      </select>

      <input
        type="number"
        value={minPrice}
        onChange={(e) => setMinPrice(Number(e.target.value))}
      />

      <input
        type="number"
        value={maxPrice}
        onChange={(e) => setMaxPrice(Number(e.target.value))}
      />

      <hr />

      <h2>Products ({filteredProducts.length})</h2>

      {filteredProducts.map((product) => (
        <div key={product.id}>
          <h3>{product.name}</h3>

          <p>
            {product.category} | {product.brand}
          </p>

          <p>${product.price}</p>
        </div>
      ))}
    </main>
  );
}
