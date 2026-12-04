import "../../App.css";
import { NavLink } from "react-router-dom"
import SearchIcon from "../../Image/SearchIcon.png"
import WishListIcon from "../../Image/WishListIcon.png"
import BegIcon from "../../Image/BegIcon.png"
import ProfileIcon from "../../Image/ProfileIcon.png"
import { useEffect } from "react";
import { IoMenuSharp } from "react-icons/io5";
import { IoClose } from "react-icons/io5";
import useToggle from "../../CustomHooks/useToggle";

function Header() {
    const [menuOpen, setMenuOpen] = useToggle();
    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "auto";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [menuOpen]);
    return (
        <>
            <div className="flex items-center justify-between commonPadding h-16 sm:h-20">
                <div className="">
                    <h1 className="font-semibold text-xl sm:text-2xl md:text-3xl tracking-wider font-Playfair text-[#1B1B1C]">AURELIA</h1>
                </div>
                <nav className={`font-jakarta uppercase
                        ${menuOpen ? "sm:hidden flex flex-col items-center gap-10 fixed top-16 left-0 w-full h-[calc(100vh-64px)] bg-white py-6 z-50"
                        : "hidden sm:flex gap-4 md:gap-6 items-center"}`}>
                    <NavLink to="/" className={({ isActive }) => isActive ? "text-[#94452C] font-bold text-sm sm:text-base md:text-lg" : "text-[#55433E] hover:text-[#94452C] font-semibold text-xs sm:text-sm md:text-base"} onClick={() => {
                        if (window.innerWidth < 640) {
                            setMenuOpen(false);
                        }
                    }}>
                        Home
                    </NavLink>
                    <NavLink to="/Product" className={({ isActive }) => isActive ? "text-[#94452C] font-bold text-sm sm:text-base md:text-lg" : "text-[#55433E] hover:text-[#94452C] font-semibold text-xs sm:text-sm md:text-base"} onClick={() => {
                        if (window.innerWidth < 640) {
                            setMenuOpen(false);
                        }
                    }}>
                        Product
                    </NavLink>
                    <NavLink to="/About" className={({ isActive }) => isActive ? "text-[#94452C] font-bold text-sm sm:text-base md:text-lg" : "text-[#55433E] hover:text-[#94452C] font-semibold text-xs sm:text-sm md:text-base"} onClick={() => {
                        if (window.innerWidth < 640) {
                            setMenuOpen(false);
                        }
                    }}>
                        About
                    </NavLink>
                    <NavLink to="/Contact" className={({ isActive }) => isActive ? "text-[#94452C] font-bold text-sm sm:text-base md:text-lg" : "text-[#55433E] hover:text-[#94452C] font-semibold text-xs sm:text-sm md:text-base"} 
                    onClick={() => {
                        if (window.innerWidth < 640) {
                            setMenuOpen(false);
                        }
                    }}>
                        Contact
                    </NavLink>
                </nav>
                <div className="flex items-center gap-3 sm:gap-4">
                    <div className="cursor-pointer">
                        <img src={SearchIcon} alt="header search icon" className="w-5 h-5" />
                    </div>
                    <div className="cursor-pointer hidden sm:block relative">
                        <img src={WishListIcon} alt="header search icon" className="w-5 h-5" />
                        <span className="absolute -top-2 -right-1 bg-[#94452C] text-white text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center">3</span>
                    </div>
                    <div className=" cursor-pointer relative">
                        <img src={BegIcon} alt="header search icon" className="h-5 w-5" />
                        <span className="absolute -top-2 -right-1 bg-[#94452C] text-white text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center">2</span>
                    </div>
                    <div className="w-7 h-7 bg-[#94452C] rounded-sm hidden sm:flex items-center justify-center p-1.5 cursor-pointer">
                        <img src={ProfileIcon} alt="header search icon" className="w-full" />
                    </div>
                    <div
                        className="cursor-pointer block sm:hidden"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen
                            ? <IoClose className="w-6 h-6 text-[#55433E]" />
                            : <IoMenuSharp className="w-6 h-6 text-[#55433E]" />
                        }
                    </div>
                </div>
            </div>
        </>
    )
}
export default Header;