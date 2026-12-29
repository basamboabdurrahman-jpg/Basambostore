import { useState } from "react";
import { FaSearch, FaShoppingCart, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useCart } from "./context";
import { BiMenu, BiChevronLeft, BiChevronRight } from "react-icons/bi";
import { CartCard } from "./productsCard";
import emptyCart from "../assets/empty-cart.jpg";
import { categories } from "../config/categories";


export const Front = () => {
    const {
        cartItems,
        removeFromCart,
        checkOut
    } = useCart();

    const [openCart, setOpenCart] = useState(false);
    const [search, setSearch] = useState("");
    const [categoryPage, setCategoryPage] = useState(0);

    const categoriesPerPage = 6;

    const startIndex = categoryPage * categoriesPerPage;

    const visibleCategories = categories.slice(
        startIndex,
        startIndex + categoriesPerPage
    );

    const totalCategoryPages = Math.ceil(
        categories.length / categoriesPerPage
    );

    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price,
        0
    );

    return (
        <>
            <header className="hidden md:block fixed top-0 left-0 w-full z-50 bg-white shadow-md">

                {/* TOP NAVIGATION */}
                <div className="flex items-center justify-between px-8 py-4">

                    {/* LOGO */}
                    <Link to="/" className="text-2xl font-bold text-[#6D071A]">
                        BasamboStore
                    </Link>

                    {/* MAIN LINKS */}
                    <nav className="flex items-center gap-8 font-medium">
                        <Link to="/" className="hover:text-[#6D071A]">
                            Home
                        </Link>

                        <Link to="/about" className="hover:text-[#6D071A]">
                            About
                        </Link>

                        <Link to="/contact" className="hover:text-[#6D071A]">
                            Contact
                        </Link>
                    </nav>

                    {/* CART BUTTON */}
                    <button
                        onClick={() => setOpenCart(true)}
                        className="relative text-2xl text-[#6D071A]"
                    >
                        <FaShoppingCart />

                        {cartItems.length > 0 && (
                            <span className="absolute -top-3 -right-3 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                                {cartItems.length}
                            </span>
                        )}
                    </button>
                </div>


                {/* SEARCH AND CATEGORY NAVIGATION */}
                <div className="flex items-center justify-between gap-6 px-8 py-4 border-t">

                    {/* SEARCH BAR */}
                    <div className="flex items-center border border-gray-300 rounded-full px-4 py-2 w-64">
                        <FaSearch className="text-gray-500" />

                        <input
                            type="text"
                            placeholder="Search products..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="outline-none px-3 w-full"
                        />
                    </div>


                    {/* CATEGORY NAVIGATION */}
                    <div className="flex items-center gap-3 overflow-hidden">

                        {/* PREVIOUS BUTTON */}
                        <button
                            onClick={() =>
                                setCategoryPage((prev) => prev - 1)
                            }
                            disabled={categoryPage === 0}
                            className="bg-[#6D071A] text-white p-3 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed hover:bg-red-700 transition"
                        >
                            <BiChevronLeft size={22} />
                        </button>


                        {/* ALL PRODUCTS */}
                        {categoryPage === 0 && (
                            <Link
                                to="/all"
                                className="bg-white text-gray-700 px-5 py-3 rounded-xl border border-gray-300 text-base font-semibold whitespace-nowrap hover:bg-[#6D071A] hover:text-white hover:shadow-md transition duration-300"
                            >
                                All Products
                            </Link>
                        )}


                        {/* DYNAMIC CATEGORIES */}
                        {visibleCategories.map((item) => (
                            <Link
                                key={item.slug}
                                to={`/category/${item.slug}`}
                                className="bg-white text-gray-700 px-5 py-3 rounded-xl border border-gray-300 text-base font-semibold whitespace-nowrap hover:bg-[#6D071A] hover:text-white hover:shadow-md transition duration-300"
                            >
                                {item.name}
                            </Link>
                        ))}


                        {/* NEXT BUTTON */}
                        <button
                            onClick={() =>
                                setCategoryPage((prev) => prev + 1)
                            }
                            disabled={
                                categoryPage >= totalCategoryPages - 1
                            }
                            className="bg-[#6D071A] text-white p-3 rounded-xl disabled:opacity-30 disabled:cursor-not-allowed hover:bg-red-700 transition"
                        >
                            <BiChevronRight size={22} />
                        </button>

                    </div>
                </div>
            </header>


            {/* DESKTOP CART OVERLAY */}
            {openCart && (
                <div className="fixed inset-0 z-[100] bg-black/50 flex justify-end">

                    <div className="bg-white w-full max-w-md h-full p-6 overflow-y-auto">

                        <div className="flex justify-between items-center mb-8">
                            <h2 className="text-2xl font-bold">
                                Your Cart
                            </h2>

                            <button
                                onClick={() => setOpenCart(false)}
                                className="text-2xl text-gray-600"
                            >
                                <FaTimes />
                            </button>
                        </div>


                        {cartItems.length === 0 ? (
                            <div className="text-center mt-20">
                                <img
                                    src={emptyCart}
                                    alt="Empty cart"
                                    className="w-48 mx-auto"
                                />

                                <p className="text-gray-500 mt-4">
                                    Your cart is currently empty.
                                </p>
                            </div>
                        ) : (
                            <>
                                <div className="space-y-5">
                                    {cartItems.map((item) => (
                                        <CartCard
                                            key={item.id}
                                            id={item.id}
                                            price={item.price}
                                            title={item.title}
                                            image={item.thumbnail}
                                            action={() =>
                                                removeFromCart(item.id)
                                            }
                                        />
                                    ))}
                                </div>

                                <div className="border-t mt-8 pt-5">
                                    <div className="flex justify-between font-bold text-lg">
                                        <span>Total:</span>
                                        <span>
                                            ${totalPrice.toFixed(2)}
                                        </span>
                                    </div>

                                    <button
                                        onClick={checkOut}
                                        className="bg-[#6D071A] text-white w-full py-3 rounded-lg mt-6 hover:bg-red-800 transition"
                                    >
                                        Checkout
                                    </button>
                                </div>
                            </>
                        )}

                    </div>
                </div>
            )}

        </>
    );
};



/* =========================
   MOBILE NAVIGATION
========================= */

export const MobileNav = () => {

    const {
        cartItems,
        removeFromCart,
        checkOut
    } = useCart();

    const [openMenu, setOpenMenu] = useState(false);
    const [openCart, setOpenCart] = useState(false);

    const totalPrice = cartItems.reduce(
        (total, item) => total + item.price,
        0
    );

    return (
        <>
            <nav className="md:hidden fixed top-0 left-0 w-full z-50 bg-white shadow-md flex items-center justify-between px-5 py-4">

                {/* MENU BUTTON */}
                <button
                    onClick={() => setOpenMenu(true)}
                    className="text-3xl text-[#6D071A]"
                >
                    <BiMenu />
                </button>


                {/* LOGO */}
                <Link to="/" className="text-xl font-bold text-[#6D071A]">
                    BasamboStore
                </Link>


                {/* CART BUTTON */}
                <button
                    onClick={() => setOpenCart(true)}
                    className="relative text-2xl text-[#6D071A]"
                >
                    <FaShoppingCart />

                    {cartItems.length > 0 && (
                        <span className="absolute -top-3 -right-3 bg-red-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                            {cartItems.length}
                        </span>
                    )}
                </button>

            </nav>


            {/* MOBILE MENU */}
            {openMenu && (
                <div className="fixed inset-0 z-[100] bg-black/50">

                    <div className="bg-white w-4/5 max-w-sm h-full p-6 overflow-y-auto">

                        <div className="flex justify-between items-center mb-8">

                            <h2 className="text-xl font-bold text-[#6D071A]">
                                BasamboStore
                            </h2>

                            <button
                                onClick={() => setOpenMenu(false)}
                                className="text-2xl"
                            >
                                <FaTimes />
                            </button>

                        </div>


                        {/* MAIN LINKS */}
                        <div className="flex flex-col gap-5 border-b pb-6">

                            <Link
                                to="/"
                                onClick={() => setOpenMenu(false)}
                            >
                                Home
                            </Link>

                            <Link
                                to="/about"
                                onClick={() => setOpenMenu(false)}
                            >
                                About
                            </Link>

                            <Link
                                to="/contact"
                                onClick={() => setOpenMenu(false)}
                            >
                                Contact
                            </Link>

                            <Link
                                to="/all"
                                onClick={() => setOpenMenu(false)}
                            >
                                All Products
                            </Link>

                        </div>


                        {/* DYNAMIC CATEGORY LINKS */}
                        <div className="mt-6">

                            <h3 className="font-bold text-lg mb-5 text-[#6D071A]">
                                Shop by Category
                            </h3>

                            <div className="flex flex-col gap-4">

                                {categories.map((item) => (
                                    <Link
                                        key={item.slug}
                                        to={`/category/${item.slug}`}
                                        onClick={() => setOpenMenu(false)}
                                        className="text-gray-700 hover:text-[#6D071A] hover:translate-x-1 transition"
                                    >
                                        {item.name}
                                    </Link>
                                ))}

                            </div>
                        </div>

                    </div>
                </div>
            )}


            {/* MOBILE CART OVERLAY */}
            {openCart && (
                <div className="fixed inset-0 z-[100] bg-black/50 flex justify-end">

                    <div className="bg-white w-full max-w-md h-full p-6 overflow-y-auto">

                        <div className="flex justify-between items-center mb-8">

                            <h2 className="text-2xl font-bold">
                                Your Cart
                            </h2>

                            <button
                                onClick={() => setOpenCart(false)}
                                className="text-2xl text-gray-600"
                            >
                                <FaTimes />
                            </button>

                        </div>


                        {cartItems.length === 0 ? (
                            <div className="text-center mt-20">

                                <img
                                    src={emptyCart}
                                    alt="Empty cart"
                                    className="w-48 mx-auto"
                                />

                                <p className="text-gray-500 mt-4">
                                    Your cart is currently empty.
                                </p>

                            </div>
                        ) : (
                            <>
                                <div className="space-y-5">

                                    {cartItems.map((item) => (
                                        <CartCard
                                            key={item.id}
                                            id={item.id}
                                            price={item.price}
                                            title={item.title}
                                            image={item.thumbnail}
                                            action={() =>
                                                removeFromCart(item.id)
                                            }
                                        />
                                    ))}

                                </div>


                                <div className="border-t mt-8 pt-5">

                                    <div className="flex justify-between font-bold text-lg">
                                        <span>Total:</span>
                                        <span>
                                            ${totalPrice.toFixed(2)}
                                        </span>
                                    </div>

                                    <button
                                        onClick={checkOut}
                                        className="bg-[#6D071A] text-white w-full py-3 rounded-lg mt-6 hover:bg-red-800 transition"
                                    >
                                        Checkout
                                    </button>

                                </div>
                            </>
                        )}

                    </div>
                </div>
            )}

        </>
    );
};
