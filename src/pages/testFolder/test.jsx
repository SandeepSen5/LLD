import { useState, useEffect, useMemo } from 'react';

const pageSize = 20;
const Debounce = 300;

const BRANDS = ["Nike", "Puma", "Adidas", "Roadster", "HRX", "Levis", "Zara", "H&M"];
const TYPES = ["T-Shirt", "Jeans", "Sneakers", "Jacket", "Hoodie", "Shorts", "Kurta", "Watch"];

function fetchProducts(fail) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (fail) return reject(new Error('error'));
      resolve(
        Array.from({ length: 500 }, (_, i) => {
          const brand = BRANDS[i % BRANDS.length];
          const type = TYPES[(i * 3) % TYPES.length];
          return { id: i + 1, name: `${brand} ${type}`, price: 499 + ((i * 137) % 4500) };
        })
      )
    }, 700)
  })
}

function useDebounce(value, delay) {

  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return (() => clearTimeout(id))
  }, [value, delay])
  return debounced;
}

export default function ProductList() {

  const [items, setItems] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | error | success
  const [simulateError, setSimulateError] = useState(false);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const debounceQuery = useDebounce(query, Debounce);

  const load = (fail) => {

  }

}
