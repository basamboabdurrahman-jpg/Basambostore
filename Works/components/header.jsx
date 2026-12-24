import { useState } from "react";
import { FaSearch, FaShoppingCart, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useCart } from "./context";
import { BiMenu } from "react-icons/bi";
import { CartCard } from "./productsCard";
import emptyCart from "../assets/empty-cart.jpg";

export const Front = () => {

  const [showCart, setShowCart] = useState(false);

  const { cartItems, removeFromCart, checkOut } = useCart();

  // CART COUNT
  const cartCount = cartItems.length;

  // TOTAL PRICE
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  // CHECKOUT
  const CheckOut = () => {
    checkOut();
    setShowCart(false);
  };

  return (
    <header className="hidden md:block">

      {/* MAIN NAVBAR */}
      <nav className="fixed top-0 left-0 z-50 flex items-center justify-between w-full h-[70px] px-8 bg-black shadow-lg">

        <Link to="/" className="text-2xl font-bold text-red-500">
          Basambo<span className="text-white">Store</span>
        </Link>

        <ul className="hidden md:flex items-center gap-10 text-white">

          <li className="hover:text-red-500 transition">
            <Link to="/">Home</Link>
          </li>

          <li className="hover:text-red-500 transition">
            <Link to="/about">About</Link>
          </li>

          <li className="hover:text-red-500 transition">
            <Link to="/contact">Contact</Link>
          </li>

        </ul>

        {/* CART ICON */}
        <div
          onClick={() => setShowCart(true)}
          className="relative cursor-pointer"
        >

          <FaShoppingCart className="text-white text-2xl hover:text-red-500 transition" />

          <span className="absolute -top-3 -right-3 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {cartCount}
          </span>

        </div>

      </nav>


      {/* FULL-SCREEN SHOPPING CART */}
      <div
        className={`fixed inset-0 h-screen w-full bg-white z-[100] overflow-y-auto transform transition-transform duration-300 ease-in-out ${showCart ? "translate-x-0" : "-translate-x-full"
          }`}
      >

        {/* CART HEADER */}
        <div className="flex items-center justify-between px-8 py-6 border-b shadow-sm">

          <h2 className="text-2xl font-bold">
            🛒 Shopping Cart
          </h2>

          <FaTimes
            size={28}
            onClick={() => setShowCart(false)}
            className="cursor-pointer hover:text-red-600"
          />

        </div>


        {/* EMPTY CART */}
        {cartItems.length < 1 ? (

          <div className="min-h-[80vh] flex flex-col items-center justify-center text-center">

            <p className="font-bold text-2xl mb-5">
              Sorry, your cart is empty
            </p>

            <img
              src={emptyCart}
              alt="Empty shopping cart"
              className="w-[350px] h-[350px] object-contain"
            />

            <button
              onClick={() => setShowCart(false)}
              className="bg-red-600 text-white px-8 py-3 rounded-lg mt-6 hover:bg-red-700 transition"
            >
              Continue Shopping
            </button>

          </div>

        ) : (

          /* CART CONTENT */
          <div className="px-6 py-8">

            <h2 className="text-2xl font-bold mb-8">
              Your Cart Items ({cartCount})
            </h2>


            {/* PRODUCT GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

              {cartItems.map((item) => (

                <CartCard
                  key={item.id}
                  id={item.id}
                  price={item.price}
                  title={item.title}
                  image={item.thumbnail}
                  action={() => removeFromCart(item.id)}
                />

              ))}

            </div>


            {/* INVOICE */}
            <div className="flex flex-col items-center gap-6 mt-12 shadow-md py-8 px-5">

              <p className="font-bold text-2xl">
                Invoice
              </p>

              <div className="flex flex-col gap-3">

                {cartItems.map((item) => (

                  <p key={item.id}>
                    {item.title}: ${item.price.toFixed(2)}
                  </p>

                ))}

              </div>

              <p className="font-bold text-xl">
                Your Total Invoice: ${totalPrice.toFixed(2)}
              </p>

              <button
                onClick={CheckOut}
                className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition"
              >
                Checkout
              </button>

            </div>

          </div>

        )}

      </div>


      {/* SEARCH AND CATEGORY SECTION */}
      <section className="pt-24 px-6 pb-6 bg-gray-100">

        <div className="flex items-center justify-between gap-6">

          {/* SEARCH BAR */}
          <div className="flex flex-1 max-w-md bg-white border border-gray-300 rounded-full overflow-hidden shadow-sm">

            <input
              type="search"
              placeholder="Search for products..."
              className="w-full px-5 py-3 outline-none"
            />

            <button className="bg-red-600 text-white px-6 hover:bg-red-700">
              <FaSearch />
            </button>

          </div>


          {/* CATEGORY LINKS */}
          <div className="flex items-center gap-4">

            {[
              ["All", "/all"],
              ["Bags", "/bags"],
              ["Watches", "/watches"],
              ["Shoes", "/shoes"],
              ["Clothes", "/clothes"],
              ["Sports", "/sports"],
              ["Groceries", "/groceries"],
              ["Electronics", "/electronics"]
            ].map(([name, path]) => (

              <Link
                key={name}
                to={path}
                className="bg-white text-gray-700 px-6 py-2 rounded-full border hover:bg-red-600 hover:text-white transition"
              >
                {name}
              </Link>

            ))}

          </div>

        </div>

      </section>

    </header>
  );
};


export const MobileNav = () => {

  const [showMenu, setShowMenu] = useState(false);
  const [showCart, setShowCart] = useState(false);

  const { cartItems, removeFromCart, checkOut } = useCart();

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price,
    0
  );

  const handleCheckout = () => {
    checkOut();
    setShowCart(false);
  };

  return (
    <header className="md:hidden fixed top-0 left-0 w-full bg-black z-50 shadow-lg">

      {/* Main Mobile Navigation */}
      <div className="flex items-center justify-between px-4 py-4">

        {/* Logo and Hamburger */}
        <div className="flex items-center gap-2 shrink-0">

          <BiMenu
            size={25}
            color="white"
            className="cursor-pointer shrink-0"
            onClick={() => setShowMenu(true)}
          />

          <Link to="/" className="text-base sm:text-lg font-bold text-red-500 whitespace-nowrap">
            Basambo<span className="text-white">Store</span>
          </Link>

        </div>


        {/* Main Pages */}
        <nav className="hidden min-[400px]:flex items-center gap-2 sm:gap-3 text-white text-xs sm:text-sm font-medium whitespace-nowrap">

          <Link to="/" className="hover:text-red-500">
            Home
          </Link>

          <Link to="/about" className="hover:text-red-500">
            About
          </Link>

          <Link to="/contact" className="hover:text-red-500">
            Contact
          </Link>

        </nav>


        {/* Shopping Cart Icon */}
        <div
          className="relative cursor-pointer shrink-0"
          onClick={() => setShowCart(true)}
        >

          <FaShoppingCart className="text-white text-xl" />

          <span className="absolute -top-3 -right-3 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
            {cartItems.length}
          </span>

        </div>

      </div>


      {/* Mobile Navigation Menu */}
      <nav
        className={`fixed inset-y-0 left-0 h-screen w-full bg-white z-[60] overflow-y-auto transform transition-transform duration-300 ease-in-out ${showMenu ? "translate-x-0" : "-translate-x-full"
          }`}
      >

        {/* Menu Header */}
        <div className="flex items-center justify-between px-6 py-6 border-b">

          <h2 className="text-2xl font-bold text-[#6D071A]">
            BasamboStore
          </h2>

          <FaTimes
            size={25}
            className="cursor-pointer hover:text-red-600"
            onClick={() => setShowMenu(false)}
          />

        </div>


        <div className="px-8 py-8">

          {/* Main Navigation */}
          <p className="text-sm uppercase tracking-widest text-gray-500 font-semibold mb-5">
            Main Navigation
          </p>

          <ul className="flex flex-col gap-6 text-lg font-semibold">

            {[
              ["Home", "/"],
              ["About", "/about"],
              ["Contact", "/contact"]
            ].map(([name, path]) => (

              <li key={name}>
                <Link
                  to={path}
                  onClick={() => setShowMenu(false)}
                  className="block hover:text-[#6D071A] transition"
                >
                  {name}
                </Link>
              </li>

            ))}

          </ul>


          {/* Shopping Categories */}
          <div className="border-t border-gray-200 mt-8 pt-8">

            <p className="text-sm uppercase tracking-widest text-gray-500 font-semibold mb-5">
              Shopping Categories
            </p>

            <ul className="flex flex-col gap-6 text-lg font-semibold">

              {[
                ["All Products", "/all"],
                ["Bags", "/bags"],
                ["Shoes", "/shoes"],
                ["Watches", "/watches"],
                ["Clothes", "/clothes"],
                ["Sports", "/sports"],
                ["Groceries", "/groceries"],
                ["Electronics", "/electronics"]
              ].map(([name, path]) => (

                <li key={name}>
                  <Link
                    to={path}
                    onClick={() => setShowMenu(false)}
                    className="block hover:text-[#6D071A] transition"
                  >
                    {name}
                  </Link>
                </li>

              ))}

            </ul>

          </div>

        </div>

      </nav>


      {/* Full-Screen Mobile Shopping Cart */}
      <div
        className={`fixed inset-0 h-screen w-full bg-white z-[70] overflow-y-auto transform transition-transform duration-300 ease-in-out ${showCart ? "translate-x-0" : "translate-x-full"
          }`}
      >

        {/* Cart Header */}
        <div className="flex items-center justify-between px-6 py-6 border-b shadow-sm">

          <h2 className="text-2xl font-bold">
            🛒 Shopping Cart
          </h2>

          <FaTimes
            size={25}
            className="cursor-pointer hover:text-red-600"
            onClick={() => setShowCart(false)}
          />

        </div>


        {/* Empty Cart */}
        {cartItems.length === 0 ? (

          <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-5">

            <p className="font-bold text-2xl mb-5">
              Sorry, your cart is empty
            </p>

            <img
              src={emptyCart}
              alt="Empty shopping cart"
              className="w-[280px] h-[280px] object-contain"
            />

            <button
              onClick={() => setShowCart(false)}
              className="bg-[#6D071A] text-white px-8 py-3 rounded-lg mt-6 hover:bg-red-700 transition"
            >
              Continue Shopping
            </button>

          </div>

        ) : (

          /* Populated Cart */
          <div className="px-5 py-8">

            <h2 className="text-xl font-bold mb-6">
              Your Cart Items ({cartItems.length})
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

              {cartItems.map((item) => (

                <CartCard
                  key={item.id}
                  id={item.id}
                  price={item.price}
                  title={item.title}
                  image={item.thumbnail}
                  action={() => removeFromCart(item.id)}
                />

              ))}

            </div>


            {/* Invoice */}
            <div className="flex flex-col items-center gap-5 mt-12 shadow-md py-8 px-5">

              <p className="font-bold text-2xl">
                Invoice
              </p>

              <div className="w-full">

                {cartItems.map((item) => (

                  <p key={item.id} className="mb-3 text-sm">
                    {item.title}: ${item.price.toFixed(2)}
                  </p>

                ))}

              </div>

              <p className="font-bold text-xl text-center">
                Your Total Invoice: ${totalPrice.toFixed(2)}
              </p>

              <button
                onClick={handleCheckout}
                className="bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition"
              >
                Checkout
              </button>

            </div>

          </div>

        )}

      </div>

    </header>
  );
};
