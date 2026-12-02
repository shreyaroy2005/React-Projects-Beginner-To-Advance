
import { useLocation } from "react-router-dom";

function ProductDetails() {
    const location = useLocation();
    const product = location.state.product;

    if (!product) {
        return <h1 className="text-white">Loading...</h1>;
    }

    return (
        <div className="min-h-screen bg-black text-white px-6 py-12">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

                <div className="bg-[#111] rounded-2xl p-8 flex items-center justify-center">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full max-w-md h-[500px] object-contain"
                    />

                </div>

                <div>

                    <p className="text-gray-400 uppercase tracking-widest text-sm mb-3">
                        {product.category}
                    </p>

                    <h1 className="text-4xl md:text-5xl font-bold mb-5">
                        {product.name}
                    </h1>
                    <div className="flex items-center gap-2 mb-5">
                        <div className="text-yellow-400 text-xl">
                            ★★★★★
                        </div>
                        <div className="text-gray-400">
                            (24 Reviews)
                        </div>
                    </div>
                    <h2 className="text-3xl font-semibold mb-6">
                        ₹{product.price}
                    </h2>
                    <p className="text-gray-400 leading-7 mb-8">
                        Elevate your everyday style with this premium {product.name}. Designed with comfort and modern
                        fashion in mind, this piece is perfect for creating
                        a stylish and effortless look.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4">

                        <button
                            className="flex-1 bg-white text-black py-4 rounded-xl
              font-semibold hover:bg-gray-200 transition"
                        >
                            Add to Cart
                        </button>

                        <button
                            className="flex-1 border border-white py-4 rounded-xl
              font-semibold hover:bg-white hover:text-black transition"
                        >
                            Buy Now
                        </button>

                    </div>

                    <div className="border-t border-gray-800 mt-10 pt-6 space-y-3">

                        <div>
                            <span className="text-gray-400">
                                Product ID: {product.id}
                            </span>
                        </div>

                        <div>
                            <span className="text-gray-400">
                                Category:  {product.category}
                            </span>

                        </div>

                        <div>
                            <span className="text-gray-400">
                                Availability:  <span className="text-green-400">
                                    In Stock
                                </span>
                            </span>

                        </div>

                    </div>

                </div>

            </div>
        </div>
    );
}

export default ProductDetails;