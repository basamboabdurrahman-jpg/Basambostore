import {
  BrowserRouter,
  createBrowserRouter,
  Route,
  Router,
  RouterProvider,
  Routes,
} from "react-router-dom";
import { Home } from "./pages/home";
import { About } from "./pages/about";
import { Contact } from "./pages/contact";
import { Header, MobileNav } from "./components/header";
import { Footer } from "./components/footer";
import { CartProvider } from "./components/context";
import { MenClothing } from "./pages/menClothing";
import { WomenClothing } from "./pages/womenClothing";
import { Jewelery } from "./pages/jewelery";
import { Electronics } from "./pages/electronics";
import { Users } from "./pages/users";
import { CreateForm } from "./components/form";

// export const router = createBrowserRouter(
//     [
//   { path: "/", element: <Home /> },
//   { path: "/about", element: <About /> },
//   { path: "/contact", element: <Contact /> },
// ]);

export const App = () => {
  return (
    <BrowserRouter>
    <CartProvider>
      <MobileNav/>
      <Header />
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/menClothing" element={<MenClothing />} />
        <Route path="/womenClothing" element={<WomenClothing />} />
        <Route path="/jewelry" element={<Jewelery/>}/>
        <Route path="/electronics" element={<Electronics/>}/>
        <Route path="/users" element={<Users/>}/>    
        <Route path="/form" element={<CreateForm/>}/>      
      </Routes>
      <Footer/>
      </CartProvider>
    </BrowserRouter>
  );
};