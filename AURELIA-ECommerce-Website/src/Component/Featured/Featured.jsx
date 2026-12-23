import { useState } from "react";
import ProductsList from "../../Data/ProductsList";
import Card from "../Card/Card";
import "../../App.css"
import { NavLink } from "react-router-dom";
function Featured() {
    const [data] = useState(ProductsList);
    return (
        <>
            <div className="commonPadding my-5 sm:my-7 md:my-11">
                <div className="flex items-center justify-between gap-2">
                <div className="flex items-start gap-2 flex-col">
                    <p className="text-[10px] md:text-xs tracking-[2px] text-[#94452C] font-bold ">
                        SIGNATURE ENSEMBLES
                    </p>

                    <h3 className="font-Playfair text-2xl sm:text-3xl md:text-[42px] text-[#1B1B1C] font-medium">
                        Featured Curations
                    </h3>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                    <div className="flex flex-wrap items-center text-[#1B1B1C] bg-[#F0EDED] py-1 px-3 ">
                        <button className="bg-white px-2 py-1 font-semibold uppercase font-jakarta text-[10px] md:text-xs">All</button>
                        <button className="uppercase font-jakarta text-[10px] md:text-xs px-2 font-semibold">NEW IN</button>
                        <button className="uppercase font-jakarta px-2 font-semibold text-[10px] md:text-xs">BEST SELLERS</button>
                        <button className="uppercase font-jakarta px-2 font-semibold text-[10px] md:text-xs">RUNWAY EDITION</button>
                    </div>
                    <NavLink to="/Product" className="flex items-center gap-1 uppercase font-jakarta font-semibold text-[10px] md:text-xs">
                    <span>VIEW ALL</span>
                        <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg">
                            <path d="M8.11667 6H0V4.66667H8.11667L4.38333 0.933333L5.33333 0L10.6667 5.33333L5.33333 10.6667L4.38333 9.73333L8.11667 6Z" fill="#94452C" />
                        </svg>

                    </NavLink>
                </div>
                </div>
                <div className="Gridcontainer py-5 sm:py-7 md:py-10">
                    {
                        data.slice(0, 5).map((item) => (
                            <Card key={item.id} {...item} />
                        ))
                    }
                </div>
            </div>
        </>

    )
}
export default Featured;