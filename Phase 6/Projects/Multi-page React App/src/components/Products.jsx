import { useEffect, useState } from "react";
// 1. Import useSearchParams from react-router
import { useSearchParams } from "react-router";
import Navbar from "./Navbar";

function Products() {
    const [searchParams, setSearchParams] = useSearchParams();
    const search = searchParams.get("q") || "";
    const [products, setProducts] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function getData() {
            try {
                const response = await fetch(
                    "http://localhost:5000/api/products"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch products");
                }

                const data = await response.json();
                setProducts(data.products);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        getData();
    },[]);

    function handleSearchChange(event) {
        const value = event.target.value;
        if (value) {
            setSearchParams({ q: value });
        } else {
            setSearchParams({});
        }
    }

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <p className="text-2xl font-bold text-blue-700">
                    Loading...
                </p>
            </div>
        );
    }

    if (error) {
        throw new Error(error);
    }

    const filterProduct = products.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gray-50">

            <div className="mx-auto mt-10 max-w-7xl px-4 pb-12">
                <h1 className="mb-6 text-center text-3xl font-bold text-gray-800">
                    Our Products
                </h1>

                <div className="mb-8 flex justify-center">
                    <input
                        type="text"
                        value={search}
                        onChange={handleSearchChange}
                        placeholder="Search products..."
                        className="w-full max-w-xl rounded-xl border border-gray-300 bg-white p-3 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    />
                </div>

                {filterProduct.length === 0 ? (
                    <p className="py-10 text-center text-lg text-gray-500">
                        No products found
                    </p>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {filterProduct.map((product) => (
                            <div
                                key={product.id}
                                className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                            >
                                <div className="flex h-52 items-center justify-center bg-white p-4">
                                    <img
                                        src={product.thumbnail}
                                        alt={product.title}
                                        className="h-full w-full object-contain"
                                    />
                                </div>

                                <div className="p-4">
                                    <h2 className="mb-2 line-clamp-2 text-lg font-semibold text-gray-800">
                                        {product.title}
                                    </h2>

                                    <p className="mb-3 text-sm text-gray-500">
                                        {product.category}
                                    </p>

                                    <div className="flex items-center justify-between">
                                        <p className="text-xl font-bold text-green-700">
                                            ${product.price}
                                        </p>

                                        <button
                                            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                                            onClick={() =>
                                                console.log(
                                                    "Selected product:",
                                                    product.id
                                                )
                                            }
                                        >
                                            View Product
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default Products;