import { Route, Routes } from "react-router-dom";
import Layout from "./Layout";
import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import Product from "./Pages/Product/Product";
import Contact from "./Pages/Contact/Contact";
import ProductDetailsPage from "./Pages/ProductDetailsPage/ProductDetailsPage";
function App(){
  return(
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Product" element={<Product />} />
          <Route path="/ProductDetails/:Id" element={<ProductDetailsPage />} />
        </Route>
      </Routes>
    </>
  )
}
export default App;