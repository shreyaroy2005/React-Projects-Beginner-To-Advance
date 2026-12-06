import WomenCategory from "../../Image/WomenCategory.png"
import MenCategory from "../../Image/MenCategory.png"
import LeatherCategory from "../../Image/LeatherCategory.png"
import { Link } from "react-router-dom"
function Category() {
    return (
        <>
            <div className="w-full bg-[#F6F3F2] px-5 sm:px-8 lg:px-12 py-5 sm:py-11 ">
                <div className="flex items-center justify-center gap-2 flex-col mb-5 sm:mb-7 md:mb-11">
                    <p className="text-[10px] md:text-xs tracking-[2px] text-[#94452C] font-bold ">
                        CURATED DEPARTMENTS
                    </p>

                    <h3 className="font-Playfair text-2xl sm:text-3xl md:text-[42px] text-[#1B1B1C] font-medium">
                        Shop by Category
                    </h3>
                    <div className="h-[2px] w-12 bg-[#94452C]"></div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
                    <Link to="/Product?department=Women">
                        <div className="relative h-[430px] overflow-hidden group cursor-pointer">
                            <img
                                src={WomenCategory}
                                alt="Women's Collection"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent"></div>

                            <div className="absolute bottom-0 left-0 p-6">
                                <p className="text-[10px] md:text-xs tracking-[1.5px] mb-2 text-[#FFDBD0] font-bold">
                                    01 • ATELIER FORM
                                </p>

                                <span className="font-Playfair font-medium text-xl sm:text-2xl mb-1 text-white">
                                    Women's Collection
                                </span>

                                <p className="text-[12px] md:text-[15px] text-[#FCF9F8] font-semibold tracking-wide">
                                    EXPLORE 84 STYLES →
                                </p>
                            </div>
                        </div>
                    </Link>

                    <Link to="/Product?department=Men">
                        <div className="relative h-[430px] overflow-hidden group cursor-pointer">
                            <img
                                src={MenCategory}
                                alt="Men's Collection"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent"></div>

                            <div className="absolute bottom-0 left-0 p-6 text-white">
                                <p className="text-[10px] md:text-xs tracking-[1.5px] mb-2 text-[#FFDBD0] font-bold">
                                    02 • SARTORIAL EASE
                                </p>

                                <span className="font-Playfair font-medium text-xl sm:text-2xl mb-1 text-white ">
                                    Men's Collection
                                </span>

                                <p className="text-[12px] md:text-[15px] text-[#FCF9F8] font-semibold tracking-wide">
                                    EXPLORE 62 STYLES →
                                </p>
                            </div>
                        </div>
                    </Link>

                    <Link to={"/Product?department=Accessories"}>
                        <div className="relative h-[430px] overflow-hidden group cursor-pointer">
                            <img
                                src={LeatherCategory}
                                alt="Objects and Leather Goods"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-linear-to-t from-black/70 via-transparent to-transparent"></div>

                            <p className="absolute top-4 left-0 w-full text-center text-white text-[10px] tracking-[2px] font-Playfair">
                                AURELIA FASHION
                            </p>

                            <div className="absolute bottom-0 left-0 p-6 text-white">
                                <p className="text-[10px] md:text-xs tracking-[1.5px] mb-2 text-[#FFDBD0] font-bold">
                                    03 • CRAFTED ELEMENTS
                                </p>

                                <span className="font-Playfair font-medium text-xl sm:text-2xl mb-1 text-white ">
                                    Objects & Leather Goods
                                </span>

                                <p className="text-[12px] md:text-[15px] text-[#FCF9F8] font-semibold tracking-wide">
                                    EXPLORE 45 STYLES →
                                </p>
                            </div>
                        </div>
                    </Link>

                </div>
            </div>
        </>
    )
}

export default Category;
