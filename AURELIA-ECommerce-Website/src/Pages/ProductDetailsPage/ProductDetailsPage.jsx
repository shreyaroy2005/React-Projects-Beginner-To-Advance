import { useParams } from "react-router-dom";
import ProductsList from "../../Data/ProductsList";

function ProductDetailsPage() {
    const { Id } = useParams();
    
    const Product = ProductsList.find((item) => item.id === Number(Id))

    return (
        <>
            <div>
                <h1>Product Name {Product.name}</h1>
                <p>Showing info for Product ID: {Product.id}</p>
            </div>
        </>
    )
}
export default ProductDetailsPage;