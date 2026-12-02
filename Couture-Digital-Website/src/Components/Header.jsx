import { NavLink } from "react-router-dom"
import { IoIosSearch } from "react-icons/io"
import { MdOutlineFavoriteBorder } from "react-icons/md"
import { MdOutlineShoppingBag } from "react-icons/md"
import { IoPersonOutline } from "react-icons/io5"
import { IoIosMenu } from "react-icons/io"
function Header() {
    return (
        <>
            <div className="flex justify-between items-center gap-2.5 px-2.5 sm:px-4 py-4 sm:py-6">
                <div className="">
                    <h1 className="text-2xl md:text-3xl lg:text-4xl font-semibold font-serif">Couture Digital</h1>
                </div>
                <nav className="hidden md:flex gap-4 lg:gap-5">
                    <li className="list-none">
                        <NavLink to="/" className={({ isActive }) => isActive ? "text-sky-400 underline underline-offset-8 text-base lg:text-lg font-normal" : "text-white text-base lg:text-lg font-normal hover:text-sky-400 transition duration-300 ease-in-out"}>
                            Men
                        </NavLink>
                    </li>
                    <li className="list-none">
                        <NavLink to="/Women" className={({ isActive }) => isActive ? "text-sky-400 underline underline-offset-8 text-base lg:text-lg font-normal" : "text-white text-base lg:text-lg font-normal hover:text-sky-400 transition duration-300 ease-in-out"}>
                            Women
                        </NavLink>
                    </li>
                    <li className="list-none">
                        <NavLink to="/Kids" className={({ isActive }) => isActive ? "text-sky-400 underline underline-offset-8 text-base lg:text-lg font-normal" : "text-white text-base lg:text-lg font-normal hover:text-sky-400 transition duration-300 ease-in-out"}>
                            Kids
                        </NavLink>
                    </li>
                    <li className="list-none">
                        <NavLink to="/Footwear" className={({ isActive }) => isActive ? "text-sky-400 underline underline-offset-8 text-base lg:text-lg font-normal" : "text-white text-base lg:text-lg font-normal hover:text-sky-400 transition duration-300 ease-in-out"}>
                            Footwear
                        </NavLink>
                    </li>
                    <li className="list-none">
                        <NavLink to="/Accessories" className={({ isActive }) => isActive ? "text-sky-400 underline underline-offset-8 text-base lg:text-lg font-normal" : "text-white text-base lg:text-lg font-normal hover:text-sky-400 transition duration-300 ease-in-out"}>
                            Accessories
                        </NavLink>
                    </li>
                </nav>
                <div className="flex gap-2 md:gap-3">
                    <span><IoIosSearch className="text-base lg:text-lg" /></span>
                    <span className="hidden sm:block"><MdOutlineFavoriteBorder className="text-base lg:text-lg" /></span>
                    <span className="hidden sm:block"><MdOutlineShoppingBag className="text-base lg:text-lg" /></span>
                    <span className="hidden sm:block"><IoPersonOutline className="text-base lg:text-lg" /></span>
                    <span className="block md:hidden"><IoIosMenu className="text-base" /></span>
                </div>
            </div>
        </>
    )
}
export default Header