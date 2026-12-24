import { useState } from "react";
import { BiMenu } from "react-icons/bi";
import { FaHamburger, FaTimes } from "react-icons/fa";
import { FaBagShopping, FaCartShopping } from "react-icons/fa6";
import { MdCancel } from "react-icons/md";
import { Link } from "react-router-dom";
import emptyCart from "../assets/cary.jpg"
import { useCart } from "./context";
import { CartCard } from "./productCard";
export const Header = () => {
  const [showCart, setShowCart] = useState(false);
  const handleCart = () =>{
    setShowCart(true)
  }
 
  const [currentpage, setCurrentPage] = useState(1);
  const {cartItems, removeFromCart , checkOut} = useCart()
  const CheckOut=()=>{checkOut()}
  const totalPrice = cartItems.reduce((prev, item)=>prev + item.price, 0);
  return (
    <header className="hidden md:flex bg-white fixed w-full py-4 px-4 mb-30  justify-between">
      <div>
        <h1 className="text-xl font-[700]">
          Dammy<span className="text-red-500">Store</span>
        </h1>
      </div>
      <nav>
        <ul className="flex justify-between gap-20">
          <li
            onClick={() => setCurrentPage(1)}
            className={`${currentpage === 1 ? "text-red-500 border-b-2 border-red-500" : "text-black border-none"}`}
          >
            <Link to="/">Home</Link>
          </li>
          <li
            className={`${currentpage === 2 ? "text-red-500 border-b-2 border-red-500" : "text-black border-none"}`}
            onClick={() => setCurrentPage(2)}
          >
            <Link to="/jewelry">Jewelry</Link>
          </li>
          <li
            className={`${currentpage === 3 ? "text-red-500 border-b-2 border-red-500" : "text-black border-none"}`}
            onClick={() => setCurrentPage(3)}
          >
            <Link to="/electronics">Electronics</Link>
          </li>
          <li
            className={`${currentpage === 4 ? "text-red-500 border-b-2 border-red-500" : "text-black border-none"}`}
            onClick={() => setCurrentPage(4)}
          >
            <Link to="/menClothing">Men Clothings</Link>
          </li>
          <li
            className={`${currentpage === 5 ? "text-red-500 border-b-2 border-red-500" : "text-black border-none"}`}
            onClick={() => setCurrentPage(5)}
          >
            <Link to="/womenClothing">Women Clothings</Link>
          </li>
          <li
            className={`${currentpage === 6 ? "text-red-500 border-b-2 border-red-500" : "text-black border-none"}`}
            onClick={() => setCurrentPage(6)}
          >
            <Link to="/users">Users</Link>
          </li>
          <li
            className={`${currentpage === 7 ? "text-red-500 border-b-2 border-red-500" : "text-black border-none"}`}
            onClick={() => setCurrentPage(7)}
          >
            <Link to="/form">Registers</Link>
          </li>
        </ul>
      </nav>
      <div className="flex justify-between gap-5">
        <FaBagShopping size={20} color="red" />
        <div className="relative" onClick={handleCart}>
          <FaCartShopping size={20} color="black" />
          <p className="absolute -top-4 -right-1 text-white w-[20px] h-[20px] text-sm rounded-full bg-blue-500 flex justify-center align-center">{cartItems.length}</p>
          </div>
      </div>
      
        <div className={`fixed inset-y-0 overflow-y-scroll mb-20 left-0 h-screen w-full bg-white z-10 transform transition-transform duration-300 ease-in-out ${
  showCart ? "translate-x-0" : "-translate-x-full"}`}>
          <div onClick={()=>setShowCart(false)} className="absolute top-5 right-10">
            <FaTimes size={25}/>
          </div>
         {cartItems.length <1 ?
           <div className="flex flex-col items-center align-center">
            <img src={emptyCart} className="w-[300px]"/>
             <p className="font-bold text-xl">{"Your cart is empty"}</p>
            </div>
            :
            <div>
              <p className="text-center text-bold font-xl">Your Cart items</p>
            <div className="flex flex-col md:flex-row md:flex-wrap gap-6 justify-center px-4">
              {
                cartItems.map((item)=>(
                  <CartCard id={item.id} price={item.price} title={item.title}
                   image={item.image} action={()=>removeFromCart(item.id)}/>
                ))

              }
              </div>
              <div className="flex items-center gap-8 justify-center shadow-md flex-col align-center mt-20 ">
                <p className="font-bold text-xl">Invoice</p>
               <div>
                 {
                  cartItems.map((item)=>
                  <p>{item.title}: {item.price}</p>
                  )
                }
                 
                 </div>
                 <p className="font-bold text-lg">Your Total Invoice {totalPrice}</p>
                 <button className="bg-green-600 text-white px-5 py-3 rounded-lg mb-10" 
                 onClick={CheckOut}
                 >Checkout</button>
              </div>
             
            </div>
          }
        </div>
    
    </header>
  );
};

export const MobileNav = () =>{
  const [currentpage, setCurrentPage] = useState(0);
  const [showMenu, setShowMenu] = useState(false);
    const [showCart, setShowCart] = useState(false);
   const {cartItems, removeFromCart , checkOut} = useCart()
   const CheckOut =()=>{ checkOut()}
  const handleCart = () =>{
    setShowCart(true)
  }
    const totalPrice = cartItems.reduce((prev, item)=>prev + item.price, 0);

    return (<header className=" flex md:hidden bg-white fixed w-full py-4 px-4 mb-30  justify-between">
        <div className="flex gap-2 items-center">
        <div onClick={()=>setShowMenu(true)}><BiMenu size={20}/></div>
        
        <nav className={`fixed inset-y-0 left-0 h-screen w-full bg-white z-10 transform transition-transform duration-300 ease-in-out ${
  showMenu ? "translate-x-0" : "-translate-x-full"
}`}>
        <ul className="flex flex-col justify-between gap-10 p-10">
          <div onClick={()=>setShowMenu(false)} className="absolute top-5 right-10">
            <FaTimes size={25}/>
          </div>
          <li
            onClick={() => setCurrentPage(1)}
            className={`${currentpage === 1 ? "text-red-500 border-b-2 border-red-500" : "text-black border-none"}`}
          >
            <Link to="/">Home</Link>
          </li>
          <li
            className={`${currentpage === 2 ? "text-red-500 border-b-2 border-red-500" : "text-black border-none"}`}
            onClick={() => setCurrentPage(2)}
          >
            <Link to="/electronics">Electronics</Link>
          </li>
          <li
            className={`${currentpage === 3 ? "text-red-500 border-b-2 border-red-500" : "text-black border-none"}`}
            onClick={() => setCurrentPage(3)}
          >
            <Link to="/jewelry">Jewelry</Link>
          </li>
          <li
            className={`${currentpage === 4 ? "text-red-500 border-b-2 border-red-500" : "text-black border-none"}`}
            onClick={() => setCurrentPage(4)}
          >
            <Link to="/menClothing">Men Clothings</Link>
          </li>
          <li
            className={`${currentpage === 5 ? "text-red-500 border-b-2 border-red-500" : "text-black border-none"}`}
            onClick={() => setCurrentPage(5)}
          >
            <Link to="/womenClothing">Women Clothings</Link>
          </li>
          <li
            className={`${currentpage === 6 ? "text-red-500 border-b-2 border-red-500" : "text-black border-none"}`}
            onClick={() => setCurrentPage(6)}
          >
            <Link to="/users">Users</Link>
          </li>
          <li
            className={`${currentpage === 7 ? "text-red-500 border-b-2 border-red-500" : "text-black border-none"}`}
            onClick={() => setCurrentPage(7)}
          >
            <Link to="/form">Registers</Link>
          </li>
        </ul>
      </nav>
        <h1 className="text-xl font-[700]">
          Dammy<span className="text-red-500">Store</span>
        </h1>
      </div>
      <div className="flex justify-between gap-5">
        <FaBagShopping size={20} color="red" />
        <div className="relative" onClick={handleCart}>
          <FaCartShopping size={20} color="black" />
          <p 
          className="absolute -top-4 -right-1 text-white w-[20px] h-[20px] 
          text-sm rounded-full bg-blue-500 flex justify-center align-center">{cartItems.length}</p>
          </div>
      </div>

      <div className={`fixed inset-y-0 left-0 h-screen w-full bg-white z-10 transform transition-transform duration-300 ease-in-out ${
  showCart ? "translate-x-0" : "-translate-x-full"}`}>
          <div onClick={()=>setShowCart(false)} className="absolute top-5 right-10">
            <FaTimes size={25}/>
          </div>
         {cartItems.length <1 ?
           <div className="flex flex-col items-center align-center justify-center">
            <img src={emptyCart} className="w-[300px]"/>
             <p className="font-bold text-xl">{"Your cart is empty"}</p>
            </div>
            :
            <div className={`fixed inset-y-0 overflow-y-scroll mb-20 left-0 h-screen w-full bg-white z-10 transform transition-transform duration-300 ease-in-out ${
  showCart ? "translate-x-0" : "-translate-x-full"}`}>
          <div onClick={()=>setShowCart(false)} className="absolute top-5 right-10">
            <FaTimes size={25}/>
          </div>
         {cartItems.length <1 ?
           <div className="flex flex-col items-center align-center">
            <img src={emptyCart} className="w-[300px]"/>
             <p className="font-bold text-xl">{"Your cart is empty"}</p>
            </div>
            :
            <div>
              <p className="text-center text-bold font-xl">Your Cart items</p>
            <div className="flex flex-col md:flex-row md:flex-wrap gap-6 justify-center px-4">
              {
                cartItems.map((item)=>(
                  <CartCard id={item.id} price={item.price} title={item.title}
                   image={item.image} action={()=>removeFromCart(item.id)}/>
                ))

              }
              </div>
              <div className="flex items-center gap-8 justify-center shadow-md flex-col align-center mt-20">
                <p className="font-bold text-xl">Invoice</p>
               <div>
                 {
                  cartItems.map((item)=>
                  <p>{item.title}: {item.price}</p>
                  )
                }
                 
                 </div>
                 <p className="font-bold text-lg">Your Total Invoice {totalPrice}</p>
                 <button className="bg-green-600 text-white px-5 py-3 rounded-lg mb-10"
                 onClick={CheckOut}>Checkout</button>
              </div>
             
            </div>
          }
        </div>
          }
        </div>
    </header>)
}