
import { useEffect, useState } from "react";

export function PaginationData() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 5;

  useEffect(() => {
    async function getData() {
      try {
        const response = await fetch(
          "https://dummyjson.com/products"
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch: ${response.status}`);
        }

        const data = await response.json();
        setProducts(data.products);
      } catch (err) {
        setError(err.message);
      }
    }

    getData();
  }, []);

  // Pagination calculations
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;

  const currentProducts = products.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div className="p-6">
      <h2 className="mb-4 text-2xl font-bold">Products</h2>

      <p className="mb-4">
        Total Products: {products.length}
      </p>

      <div className="flex flex-col items-center justify-center">
        {currentProducts.map((product) => (
          <div
            key={product.id}
            className="rounded-lg border w-100 p-2 mb-1 shadow-sm"
          >
            <h3 className="font-semibold">{product.title}</h3>
            <p>${product.price}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-center gap-4">
        <button
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
          className="cursor-pointer rounded bg-blue-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          Previous
        </button>

        <span>
          Page {currentPage} of {totalPages || 1}
        </span>

        <button
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages || totalPages === 0}
          className="cursor-pointer rounded bg-blue-600 px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
}
