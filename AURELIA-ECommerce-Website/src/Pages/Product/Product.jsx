import { useState } from "react";
import ProductsList from "../../Data/ProductsList"
import Card from "../../Component/Card/Card"
import "../../App.css"
import { NavLink, useSearchParams } from "react-router-dom";
function Product() {
    const [Data] = useState(ProductsList);

    let [category, setCategory] = useSearchParams();

    let department = category.get("department");

    let filterProduct = department ?
        Data.filter((item) => item.department === department) : Data;

    return (
        <>
            <div className="commonPadding">
                <div className="pt-5">
                    <NavLink to="/"
                        className="bg-[#94452C] text-white px-5 py-2 rounded-md hover:bg-[#A95640] transition duration-300"
                    >
                        ← Back to Home
                    </NavLink>
                </div>
                <div className="Gridcontainer py-5 sm:py-7 md:py-10">
                    {
                        filterProduct.map((item) => (
                            <Card key={item.id} {...item} />
                        ))
                    }
                </div>
            </div>
        </>
    )
}
export default Product;