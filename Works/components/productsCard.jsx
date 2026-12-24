import { FaTrash } from "react-icons/fa";

export const ProductCard = ({ product, action }) => {

    return (
        <div className="bg-white rounded-lg shadow-md p-4 hover:shadow-xl transition">

            <img
                src={product.thumbnail}
                alt={product.title}
                className="w-full h-48 object-contain mb-4"
            />

            <h3 className="text-lg font-semibold">
                {product.title}
            </h3>

            <p className="text-gray-500 text-sm mb-2">
                {product.category}
            </p>

            <p className="text-red-600 font-bold text-xl">
                ${product.price}
            </p>

            <p className="text-yellow-500 mt-2">
                ★ {product.rating}
            </p>

            <button
                onClick={action}
                className="bg-red-600 text-white w-full py-2 rounded-lg mt-4 hover:bg-red-700 transition"
            >
                Add to Cart
            </button>

        </div>
    );
};


export const CartCard = ({ id, image, title, price, action }) => {

    return (
        <div className="bg-white shadow-lg rounded-lg p-4 hover:shadow-xl transition">

            <img
                src={image}
                alt={title}
                className="w-full h-[200px] object-contain border mb-3"
            />

            <p className="text-gray-500">
                {id}
            </p>

            <p className="font-semibold mt-2">
                Title: {title}
            </p>

            <p className="mt-2">
                Price: ${price.toFixed(2)}
            </p>

            <button
                onClick={action}
                className="text-red-600 text-xl mt-3 hover:text-red-800"
                title="Remove item"
            >
                <FaTrash />
            </button>

        </div>
    );
};