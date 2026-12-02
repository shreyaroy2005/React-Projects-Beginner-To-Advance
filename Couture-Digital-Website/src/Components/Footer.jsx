function Footer() {
    return (
        <>
            <div className="border-t GridContaner gap-3 px-4 py-8 bg-black/5 border-gray-600 ">
                <div className="flex flex-col items-center">
                    <h4 className="text-2xl md:text-3xl lg:text-4xl font-semibold font-serif">Couture <br /> Digital</h4>
                    <span className="text-gray-400 mt-3 text-sm sm:text-base cursor-pointer">High-Tech Couture</span>
                </div>
                <div className="">
                   <span className="text-gray-300 font-medium text-sm sm:text-base ">Subscribe to our Newsletter</span>
                   <div className="flex  w-full mt-3 sm:mt-5">
                    <input type="text" placeholder="Enter your email" className="border w-4/5 border-gray-600 rounded py-2 px-1.5 outline-none " />
                    <button className="px-4 md:px-5 lg:px-6 py-2 lg:py-2.5 rounded bg-linear-to-r from-sky-600 via-pink-500 to-sky-600 text-black text-sm md:text-base font-medium ">Join</button>
                   </div>
                </div>
                <div className="flex flex-col gap-2 items-center">
                   <h4 className="text-sky-600 font-medium text-base sm:text-lg md:text-xl">Newsletter</h4>
                   <span className="text-gray-400 hover:text-sky-600 text-sm sm:text-base cursor-pointer">Contact</span>
                   <span className="text-gray-400 hover:text-sky-600 text-sm sm:text-base cursor-pointer">Shipping</span>
                   <span className="text-gray-400 hover:text-sky-600 text-sm sm:text-base cursor-pointer">Returns</span>
                   <span className="text-gray-400 hover:text-sky-600 text-sm sm:text-base cursor-pointer">Privacy Police</span>
                   <span className="text-gray-400 hover:text-sky-600 text-sm sm:text-base cursor-pointer">Terms</span>
                </div>
            </div>
        </>
    )
}
export default Footer