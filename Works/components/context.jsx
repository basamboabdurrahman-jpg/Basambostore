import { createContext, useContext, useEffect, useState } from "react";

export const CartContext = createContext(null);

export const CartProvider = ({ children }) => {

    const [cartItems, setCartItems] = useState(
        () => JSON.parse(localStorage.getItem("cart")) || []
    );

    useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cartItems));
    }, [cartItems]);

    const addToCart = (cartItem) => {
        const alreadyInCart = cartItems.find(
            (item) => item.id === cartItem.id
        );

        if (alreadyInCart) {
            alert("Item already in cart");
            return;
        }

        setCartItems((prev) => [...prev, cartItem]);
    };

    const removeFromCart = (id) => {
        setCartItems((prev) =>
            prev.filter((item) => item.id !== id)
        );
    };

    const checkOut = () => {
        setCartItems([]);
        alert("Your orders have been placed successfully!");
    };

    return (
        <CartContext.Provider
            value={{
                addToCart,
                removeFromCart,
                cartItems,
                setCartItems,
                checkOut
            }}
        >
            {children}
        </CartContext.Provider>
    );
};

// Custom hook
export const useCart = () => {
    const context = useContext(CartContext);

    if (!context) {
        throw new Error("useCart must be used inside a CartProvider");
    }

    return context;
};