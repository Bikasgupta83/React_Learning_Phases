
import { useEffect, useState } from "react";

export function FetchData() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function getProduct() {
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

        getProduct();
    }, []);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50">
                <h1 className="animate-pulse text-xl font-semibold text-blue-600">
                    Loading Products...
                </h1>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-slate-50 p-4">
                <h1 className="rounded-xl bg-red-50 p-5 font-semibold text-red-600">
                    Error: {error}
                </h1>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 px-4 py-8 sm:px-6 lg:px-10">
            <div className="mx-auto max-w-7xl">
                <h1 className="mb-2 text-center text-3xl font-bold text-slate-900">
                    Our Products
                </h1>

                <p className="mb-8 text-center text-sm text-slate-500">
                    Explore our latest collection
                </p>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="flex h-52 items-center justify-center bg-slate-100 p-4">
                                <img
                                    src={product.thumbnail}
                                    alt={product.title}
                                    className="h-full w-full object-contain transition duration-300 group-hover:scale-105"
                                />
                            </div>

                            <div className="p-4">
                                <h3 className="mb-2 line-clamp-2 min-h-12 text-base font-semibold text-slate-800">
                                    {product.title}
                                </h3>

                                <div className="flex items-center justify-between">
                                    <h4 className="text-xl font-bold text-blue-600">
                                        ${product.price}
                                    </h4>

                                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                                        In Stock
                                    </span>
                                </div>

                                <button
                                    type="button"
                                    className="mt-4 w-full cursor-pointer rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 active:scale-95"
                                >
                                    View Product
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
