import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Front, MobileNav } from "./components/header";
import { Store } from "./pages/home";
import { ProductsByCat } from "./components/all";

import { Bags } from "./pages/bags";
import { Shoes } from "./pages/shoes";
import { Watches } from "./pages/watches";
import { Clothes } from "./pages/clothes";
import { Sports } from "./pages/sports";
import { Groceries } from "./pages/groceries";
import { Electronics } from "./pages/electronics";
import { About } from "./pages/about";

import { CartProvider } from "./components/context";
import { Footer } from "./components/footer";
import { Contact } from "./pages/contact";

export const Practice = () => {
    return (
        <CartProvider>
            <BrowserRouter>
                <Front />
                <MobileNav/>

                <Routes>
                    <Route path="/" element={<Store />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact/>} />
                    <Route path="/all" element={<ProductsByCat />} />
                    <Route path="/bags" element={<Bags />} />
                    <Route path="/shoes" element={<Shoes />} />
                    <Route path="/watches" element={<Watches />} />
                    <Route path="/clothes" element={<Clothes />} />
                    <Route path="/sports" element={<Sports />} />
                    <Route path="/groceries" element={<Groceries />} />
                    <Route path="/electronics" element={<Electronics />} />
                </Routes>

                <Footer />
            </BrowserRouter>
        </CartProvider>
    );
};