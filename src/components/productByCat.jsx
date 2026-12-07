import { useEffect, useState } from "react";
import { useCart } from "./context";
import { ProductCard } from "./productCard";

export const ProductsByCat = ({category}) => {
    const [apiData, setApiData] = useState([""]);
      const [loading, setLoading] = useState(false);
      const [error, setError] = useState("");
      const FetchAllProducts = async () => {
        const apiUrl = `https://fakestoreapi.com/products`;
        setLoading(true);
        try {
          const res = await fetch(apiUrl);
          const data = await res.json({});
          if (!res) {
            console.log("Error fetching data....");
            setError("Error fetching data....");
          }
          console.log(data);
          const mensOnly = data?.filter((item)=>item?.category==category)
          setApiData(mensOnly);
        //   return apiData.filter(()=>item.category==category)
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
    
    return(
        <div className={'w-full flex flex-wrap gap-4 justify-center'}>  
            {loading && <p>Data is laoding....</p>}
            {error !== "" && <p>{error}</p>}
               {apiData?.map((item, id) => (
                      <ProductCard
                        key={item?.id}
                        image={item?.image}
                        category={item?.category}
                        title={item?.title}
                        price={item?.price}
                        action={()=>addToCart(item, item?.id)}
                      />
                    ))}
        </div>
    )
}