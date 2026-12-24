import { useState, useEffect } from "react";
import { ProductCard } from "./productsCard";
import { useCart } from "./context";


export const ProductsByCat = ({ category = "All", search = "" }) => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const productsApi = "https://dummyjson.com/products?limit=0";


    const fetchProducts = async () => {
        try {
            const res = await fetch(productsApi);

            if (!res.ok) {
                throw new Error("Failed to fetch products");
            }

            const data = await res.json();

            setProducts(data.products);

        } catch (error) {
            setError(error.message);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);
    const { addToCart } = useCart();
    const categoryGroups = {
        Clothes: ["mens-shirts", "womens-dresses", "tops"],
        Bags: ["womens-bags"],
        Shoes: ["mens-shoes", "womens-shoes"],
        Watches: ["mens-watches", "womens-watches"],
        Sports: ["sports-accessories"],
        Electronics: [
            "laptops",
            "smartphones",
            "tablets",
            "mobile-accessories"
        ],
        Groceries: ["groceries"],
    };

    const filteredProducts = products.filter((product) => {

        const matchesCategory =
            category === "All" ||
            categoryGroups[category]?.includes(product.category);

        const matchesSearch =
            product.title.toLowerCase().includes(search.toLowerCase());

        return matchesCategory && matchesSearch;
    });

    if (loading) {
        return <p className="text-center p-10">Loading products...</p>;
    }

    if (error) {
        return <p className="text-red-600 text-center">{error}</p>;
    }

    return (
        <section className="p-6 bg-gray-100">

            <h2 className="text-2xl font-bold mb-6">
                Our Products
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                {filteredProducts.map((product) => (

                    <ProductCard
                        key={product.id}
                        product={product}
                        action={() => addToCart(product)}
                    />

                ))}

            </div>

            {filteredProducts.length === 0 && (
                <p className="text-center text-gray-500">
                    No products found.
                </p>
            )}

        </section>
    );
};