import { Route, Routes } from "react-router-dom"
import Layout from "./Components/layout"
import Men from "./Pages/Men"
import Women from "./Pages/Women"
import Kids from "./Pages/Kids"
import Footwear from "./Pages/Footwear"
import Accessories from "./Pages/Accessories"
import "./App.css"
import ProductDetails from "./Pages/ProductDetails"
function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Men />} />
          <Route path="/product-details/:id" element={<ProductDetails />} />
          <Route path="/Women" element={<Women />} />
          <Route path="/Kids" element={<Kids />} />
          <Route path="/Footwear" element={<Footwear />} />
          <Route path="/Accessories" element={<Accessories />} />
        </Route>
      </Routes>
    </>
  )
}

export default App
