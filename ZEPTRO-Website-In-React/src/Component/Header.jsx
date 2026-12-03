import { useEffect } from "react"
import { NavLink } from "react-router-dom"
import { HiX, HiMenuAlt3 } from "react-icons/hi"
import useToggle from "../CustomHooks/useToggle";
function Header() {
  const [menuToggle, menuTogglerState] = useToggle();
  useEffect(() => {
    if (menuToggle) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "auto"
    }
  }, [menuToggle])

  return (
    <>
      <div className="w-full text-black py-4 px-3 flex items-center justify-between p-2 sm:p-4">
        <h1 className="text-[#bc9cf3] text-2xl md:text-3xl lg:text-4xl italic font-serif cursor-pointer">ZE<span className="text-base sm:text-lg md:text-xl text-black">Ptro</span></h1>
        <nav className={`${menuToggle
            ? "flex flex-col absolute top-16 left-0 w-full h-screen bg-[#d0c2e8] items-center justify-evenly z-20"
            : "hidden"
          }
    sm:flex sm:flex-row sm:static sm:h-auto sm:w-auto sm:bg-transparent
    gap-5 font-serif
  `}>
          <li className="list-none">
            <NavLink
              to="/"
              className={({ isActive }) =>
                isActive
                  ? "text-purple-400 border-b-2 border-purple-500 pb-1 text-sm sm:text-base md:text-lg"
                  : "text-black hover:text-purple-400 transition-all ease-in-out duration-300 text-sm sm:text-base md:text-lg"
              }
              onClick={() => menuTogglerState(false)}
            >
              Home
            </NavLink>
          </li>
          <li className="list-none">
            <NavLink
              to="/about"
              className={({ isActive }) =>
                isActive
                  ? "text-purple-400 border-b-2 border-purple-500 pb-1 text-sm sm:text-base md:text-lg"
                  : "text-black hover:text-purple-400 transition-all ease-in-out duration-300 text-sm sm:text-base md:text-lg"
              }
               onClick={() => menuTogglerState(false)}
            >
              About
            </NavLink>
          </li>
          <li className="list-none">
            <NavLink
              to="/contact"
              className={({ isActive }) =>
                isActive
                  ? "text-purple-400 border-b-2 border-purple-500 pb-1 text-sm sm:text-base md:text-lg"
                  : "text-black hover:text-purple-400 transition-all ease-in-out duration-300 text-sm sm:text-base md:text-lg"
              }
               onClick={() => menuTogglerState(false)}
            >
              Contact
            </NavLink>
          </li>
          <li className="list-none">
            <NavLink
              to="/product"
              className={({ isActive }) =>
                isActive
                  ? "text-purple-400 border-b-2 border-purple-500 pb-1 text-sm sm:text-base md:text-lg"
                  : "text-black hover:text-purple-400 transition-all ease-in-out duration-300 text-sm sm:text-base md:text-lg"
              }
               onClick={() => menuTogglerState(false)}
            >
              Product
            </NavLink>
          </li>
        </nav>
        <div className="flex gap-2">
          <button className="bg-[#bc9cf3] hover:bg-[#9f69fd] text-white text-sm sm:text-base font-bold rounded-xl cursor-pointer px-4 sm:px-7 py-2.5 ">sign Up</button>
          <button onClick={menuTogglerState} className="text-balck text-sm sm:hidden block">
            {menuToggle ? <HiX className="w-5 h-5" /> : <HiMenuAlt3 className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </>
  )
}
export default Header