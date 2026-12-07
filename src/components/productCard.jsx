import { FiDelete } from "react-icons/fi";
import { useCart } from "./context";
import { FaTrash } from "react-icons/fa";

// ProductCard.jsx
export const ProductCard = ({ id, image, category, title, description, price, action }) => {

  // const addToCart = useCart().add
  return (
    <div className="bg-white rounded-md shadow-lg py-5 px-5 w-full md:w-[300px]">
      <img src={image} className="w-full h-[200px] object-contain" />
      <div>
        <p>{id}</p>
        <p>Title: {title}</p>
        <p>Category: {category}</p>
        <p>Description: {description}</p>
        <p>Price: ${price}</p>
        <button className="px-5 py-2 bg-red-500 text-white" onClick={action}>Add to Cart</button>
      </div>
    </div>
  );
};


// ProductCard.jsx
export const CartCard = ({ id, image, title,  price, action }) => {

  // const addToCart = useCart().add
  return (
    <div className="bg-white rounded-md shadow-lg py-5 px-5 w-full md:w-[300px]">
      <img src={image} className="w-full h-[200px] object-contain" />
      <div>
        <p>{id}</p>
        <p>Title: {title}</p>
        <p>Price: ${price}</p>
        <button className="p-2" onClick={action}>
          <FaTrash size={20} color="red"/>
        </button>
      </div>
    </div>
  );
};