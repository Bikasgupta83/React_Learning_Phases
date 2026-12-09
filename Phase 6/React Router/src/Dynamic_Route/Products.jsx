
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";

function Products() {
    const [searchParams, setSearchParams] = useSearchParams();
    const [search, setSearch] = useState(
        searchParams.get("search") || ""
    );
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const searchquery = searchParams.get("search") || "";

    function submitHandler(event) {
        if (event.key === "Enter") {
            setSearchParams({ search: search.trim() });
        }
    }

    useEffect(() => {
        async function getData() {
            try {
                const response = await fetch(
                    "https://dummyjson.com/products"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();
                setProducts(data.products);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        getData();
    }, []);

    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(searchquery.toLowerCase())
    );

    return (
        <div className="flex min-h-screen flex-col items-center bg-gray-100 px-4 pt-20">
            <h1 className="mb-6 text-3xl font-bold">
                Products
            </h1>

            <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                onKeyDown={submitHandler}
                placeholder="Search product and press Enter..."
                className="mb-6 w-full max-w-xl rounded-lg border border-gray-300 bg-white p-3 shadow-sm outline-none focus:border-blue-500"
            />

            {loading ? (
                <p className="text-gray-600">Loading products...</p>
            ) : error ? (
                <p className="text-red-600">{error}</p>
            ) : filteredProducts.length === 0 ? (
                <p className="text-gray-600">No products found.</p>
            ) : (
                <div className="grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredProducts.map((product) => (
                        <div
                            key={product.id}
                            className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow-md"
                        >
                            <img
                                src={product.thumbnail}
                                alt={product.title}
                                className="mb-3 h-40 w-full rounded-lg object-contain"
                            />

                            <h2 className="mb-2 font-semibold">
                                {product.title}
                            </h2>

                            <p className="text-lg font-bold text-green-700">
                                ${product.price}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default Products;
