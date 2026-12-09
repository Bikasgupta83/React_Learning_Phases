import { useEffect, useState } from "react";
import { useParams } from "react-router";

function ProductsDetails() {
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        async function getData() {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `https://dummyjson.com/products/${id}`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch product");
                }

                const data = await response.json();
                setProduct(data);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        getData();
    }, [id]);

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50">
                <p className="animate-pulse text-lg font-semibold text-blue-600">
                    Loading product...
                </p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
                <p className="rounded-lg bg-red-100 px-6 py-4 text-red-600">
                    {error}
                </p>
            </div>
        );
    }

    if (!product) {
        return <p className="p-6 text-center">Product not found.</p>;
    }

    return (
        <main className="flex min-h-screen w-full items-center justify-center bg-slate-100 p-4 antialiased">
            <div className="group w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

                <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden bg-slate-50 p-6">
                    <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                        loading="lazy"
                    />
                    <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold capitalize text-slate-700 shadow-sm backdrop-blur-sm">
                        {product.category}
                    </span>
                </div>

                <div className="flex flex-col p-5">
                    <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="flex items-center gap-1 font-semibold text-amber-600">
                            <svg
                                className="h-4 w-4 fill-current"
                                viewBox="0 0 20 20"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                            </svg>
                            {product.rating}
                        </span>
                        <span
                            className={`font-medium ${product.stock > 0 ? "text-emerald-600" : "text-rose-600"
                                }`}
                        >
                            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                        </span>
                    </div>

                    <h2 className="mb-1 text-lg font-bold tracking-tight text-slate-900 line-clamp-1">
                        {product.title}
                    </h2>

                    <p className="mb-4 text-sm leading-relaxed text-slate-500 line-clamp-2">
                        {product.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
                        <div>
                            <span className="block text-xs font-medium text-slate-400">Price</span>
                            <span className="text-2xl font-bold tracking-tight text-slate-900">
                                ${product.price}
                            </span>
                        </div>

                        <button
                            type="button"
                            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 active:scale-95"
                        >
                            Add to cart
                        </button>
                    </div>
                </div>

            </div>
        </main>
    );

}

export default ProductsDetails;