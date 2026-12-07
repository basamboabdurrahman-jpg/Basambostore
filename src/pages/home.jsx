import { useEffect, useState } from "react";
import { Header } from "../components/header";
import { Hero } from "../components/hero";

import { ProductCard } from "../components/productCard";
import { useCart } from "../components/context";

export const Home = () => {
  const [apiData, setApiData] = useState([""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const FetchAllProducts = async () => {
    const apiUrl = "https://fakestoreapi.com/products";
    setLoading(true);
    try {
      const res = await fetch(apiUrl);
      const data = await res.json({});
      if (!res) {
        console.log("Error fetching data....");
        setError("Error fetching data....");
      }
      console.log(data);
      setApiData(data);
    } catch (error) {
      console.log(error);
      setError("Error fetching data....");
    }
    setLoading(false);
  };
  useEffect(() => {
    FetchAllProducts();
  }, []);
    const {addToCart} = useCart();
  return (
    <section className="pt-20">
      <Hero />
      {loading && <p>Data is laoding....</p>}
      {error !== "" && <p>{error}</p>}
      <div className="flex flex-col md:flex-row md:flex-wrap gap-6 justify-center px-4">
        {apiData.map((item, id) => (
          <ProductCard
            key={item.id}
            image={item.image}
            category={item.category}
            title={item.title}
            price={item.price}
            action={()=>addToCart(item, item.id)}
          />
        ))}
      </div>
    </section>
  );
};