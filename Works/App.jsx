import {
  BrowserRouter,
  createBrowserRouter,
  Route,
  Router,
  RouterProvider,
  Routes,
} from "react-router-dom";
import { Front} from "./header"
import { Store } from "./home"
import { Hero } from "./hero";

export const Practice = ()=>{
    return(
        <BrowserRouter>
      <Front/>
      {/* <Hero/> */}
      <Routes>
        <Route path="/" element={<Store/>} />
        {/* <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} /> */}
      </Routes>
      {/* <Footer /> */}
    </BrowserRouter>
        
    )
}