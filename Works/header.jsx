import { FaSearch, FaShoppingCart } from "react-icons/fa";

export const Front = () => {
  return (
    <header>
      {/* Fixed Navbar */}
      <nav className="fixed top-0 left-0 z-50 hidden md:flex items-center justify-between w-full h-[60px] px-6 bg-black text-xl">
        {/* Brand Logo */}
        <h1 className="text-red-600 font-bold">
          Basambo<span className="text-blue-600">Store</span>
        </h1>

        {/* Navigation Links */}
        <ul className="flex items-center gap-12 text-red-500">
          <li className="cursor-pointer hover:text-white transition">Home</li>
          <li className="cursor-pointer hover:text-white transition">About</li>
          <li className="cursor-pointer hover:text-white transition">Contact</li>
        </ul>

        {/* Cart Icon */}
        <div>
          <FaShoppingCart className="text-red-500 cursor-pointer hover:text-white transition" />
        </div>
      </nav>

      {/* Search Section:*/}      
      <section className="pt-20 px-6 flex justify-center gap-10">
        <div className="flex ">
          <input
            type="search"
            placeholder="Search filtered ..."
            className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:border-blue-600"
          />
          <div className="w-[30px] h-[30px] flex items-center justify-center mt-2  bg-red-500 text-white ">
            <FaSearch/> 
          </div>          
        </div>
        <div className="flex gap-10">
          <button className="w-30 h-10 bg-white border-black  ">Clothes</button>
          <button>Bags</button>
          <button>Shoes</button>
          <button>Watches</button>
          <button>All</button>
        </div>
      </section>
    </header>
  );
};
