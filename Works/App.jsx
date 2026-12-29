import { BrowserRouter, Route, Routes } from "react-router-dom";

import { Front, MobileNav } from "./components/header";
import { Store } from "./pages/home";
import { ProductsByCat } from "./components/all";
import { CategoryPage } from "./pages/categoryPage";

import { About } from "./pages/about";
import { Contact } from "./pages/contact";

import { CartProvider } from "./components/context";
import { Footer } from "./components/footer";


export const Practice = () => {

    return (

        <CartProvider>

            <BrowserRouter>

                <Front />
                <MobileNav />

                <Routes>

                    <Route path="/" element={<Store />} />

                    <Route path="/about" element={<About />} />

                    <Route path="/contact" element={<Contact />} />

                    <Route path="/all" element={<ProductsByCat />} />

                    <Route
                        path="/category/:category"
                        element={<CategoryPage />}
                    />

                </Routes>

                <Footer />

            </BrowserRouter>

        </CartProvider>

    );

};