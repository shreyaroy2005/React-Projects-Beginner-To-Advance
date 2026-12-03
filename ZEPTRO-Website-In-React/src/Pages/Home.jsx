import Hero from "../Component/Hero"
import "../App.css"
import LogoMarquee from "../component/Maquee";
import HeadingText from "../component/headingText";
import { useContext } from "react";
import { ProductContext } from "../ContaxtApi/ProductDataProvider"
import Card from "../Component/Card";

function Home() {
    const  data  = useContext(ProductContext);

    return (
        <>
            <Hero />
            <LogoMarquee />
            <div className="">
                <div className="py-5 sm:py-8">
                    <HeadingText value="Our Top Beauty Products" />
                    <div className="gridContainer py-5 sm:py-10 px-2.5 sm:px-4">
                        {data?.products?.filter((items) => items.category === "beauty").map((Product) =>
                            <Card key={Product.id} {...Product} />
                        )}
                    </div>
                </div>

                <div className="py-5 sm:py-8">
                    <HeadingText value="Our Latest Product" />
                    <div className="gridContainer py-5 sm:py-10 px-4">
                        {data?.products?.slice(18).map((Product) =>
                            <Card key={Product.id} {...Product} />
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}
export default Home