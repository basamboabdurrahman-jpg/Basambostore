import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { categories } from "../config/categories";
import { ProductCard } from "../components/productsCard";
import { useCart } from "../components/context";

export const CategoryPage = () => {

    const { category } = useParams();

    const { addToCart } = useCart();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const selectedCategory = categories.find(
        (item) => item.slug === category
    );

    useEffect(() => {

        const fetchCategoryProducts = async () => {

            if (!selectedCategory) {
                setError("Category not found.");
                setLoading(false);
                return;
            }

            try {

                setLoading(true);
                setError("");

                const requests = selectedCategory.apiCategories.map(
                    async (apiCategory) => {

                        const response = await fetch(
                            `https://dummyjson.com/products/category/${apiCategory}`
                        );

                        if (!response.ok) {
                            throw new Error("Unable to retrieve products.");
                        }

                        const data = await response.json();

                        return data.products;
                    }
                );

                const results = await Promise.all(requests);

                setProducts(results.flat());

            } catch (err) {

                setError(err.message);

            } finally {

                setLoading(false);

            }
        };

        fetchCategoryProducts();

    }, [category]);

    if (loading) {
        return (
            <p className="text-center py-20 text-xl">
                Loading products...
            </p>
        );
    }

    if (error) {
        return (
            <p className="text-center py-20 text-red-600">
                {error}
            </p>
        );
    }

    return (

        <section className="pt-28 px-6 py-10 bg-gray-100 min-h-screen">

            <h1 className="text-3xl font-bold mb-3">
                {selectedCategory.name}
            </h1>

            <p className="text-gray-600 mb-8">
                Explore our {selectedCategory.name} collection.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

                {products.map((product) => (

                    <ProductCard
                        key={product.id}
                        product={product}
                        action={() => addToCart(product)}
                    />

                ))}

            </div>

            {products.length === 0 && (
                <p className="text-center text-gray-500 py-10">
                    No products available in this category.
                </p>
            )}

        </section>

    );
};