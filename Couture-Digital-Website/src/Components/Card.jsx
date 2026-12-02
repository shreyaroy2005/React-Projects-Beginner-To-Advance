import { Link } from "react-router-dom"

function Card({ product }) {
    const { name, category, price, image, id } = product;
    return (
        <>
            <Link to={`/product-details/${id}`} className=" flex flex-col gap-4 hover:border rounded p-2" state={{ product }}>
                <div className=" w-full h-72 rounded ">
                    <img src={image} alt={name} className="w-full h-full" />
                </div>
                <div className="shadow shadow-amber-100 p-3 bg-white/5 rounded">
                    <span className="text-base uppercase font-light ">{category}</span>
                    <h4 className="font-medium text-lg">{name}</h4>
                    <span className="font-medium text-sky-600 text-base">${price}</span>
                </div>
            </Link>
        </>
    )
}
export default Card