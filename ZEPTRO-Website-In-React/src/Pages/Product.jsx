import Card from "../Component/Card";
import { ProductContext } from "../ContaxtApi/ProductDataProvider"
import { useContext } from "react";

function Product() {
    const data = useContext(ProductContext);

    return (
        <>
            <div>
                <h3 className="text-center text-lg sm:text-xl md:text-3xl lg:text-5xl font-serif text-black font-bold mb-5 sm:mb-10">All Products</h3>
                <div className="gridContainer py-5 sm:py-10 px-2.5 sm:px-4">
                    {data?.products?.map((Product) =>
                        <Card key={Product.id} {...Product} />
                    )}
                </div>
            </div>
        </>
    )
}
export default Product