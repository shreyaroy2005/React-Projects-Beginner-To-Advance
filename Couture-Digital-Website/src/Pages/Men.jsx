import HeroSection from "../Components/HeroSectioon"
import Heading from "../Components/Heading"
import { useEffect, useState } from "react";
import Card from "../Components/Card";
import CategorySection from "../Components/CategorySection";
import EditorSection from "../Components/EditorSection";
function Men() {
    const [data, setData] = useState([]);
    useEffect(() => {
        async function GetData() {
            let fetchData = await fetch("../../../Data/Products.json");
            let respons = await fetchData.json();
            setData(respons);

            console.log(respons);
        }
        GetData()
    }, [])
    const Categories = [...new Set(data.map((item) => item.category))]
    return (
        <>
            <HeroSection />
            <div className=" flex flex-wrap items-center justify-center gap-2 sm:gap-4 px-4 py-4 sm:py-6 md:py-8">
                {
                    Categories.map((category) => (
                        <CategorySection key={category} category={category} />
                    ))
                }
            </div>
            <div className="flex items-center gap-2 sm:gap-3 py-2 ">
                <Heading text="Trending Now" />
                <div className=" w-2 sm:w-3 h-2 sm:h-3 bg-sky-600 rounded-full animate-pulse shadow shadow-sky-600 "></div>
            </div>
            <div className="GridContaner gap-3 py-3 sm:py-6 md:py-8 px-2 sm:px-4">
                {data.slice(1, 6).map((item) => (
                        <Card key={item.id} product={item} />
                ))}
            </div>
            <Heading text="New Arrivals" />
            <div className="GridContaner gap-3 py-3 sm:py-6 md:py-8 px-2 sm:px-4">
                {data.slice(7).map((item) => (
                        <Card key={item.id} product={item} />
                ))}
            </div>
            <Heading text="Editor's Picks" />
            <EditorSection />
        </>
    )
}
export default Men