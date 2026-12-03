function Footer(){
    return(
        <>
       <div className="w-full">
                <div className="w-full h-full grid gap-y-5 gap-x-2 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 px-4 bg-black font-serif py-10 ">
                    <div className="w-full text-start">
                        <h1 className="text-[#bc9cf3] text-2xl md:text-3xl lg:text-4xl italic font-serif cursor-pointer">ZE<span className="text-base sm:text-lg md:text-xl text-white">Ptro</span></h1>
                        <p className="pt-4 text-white  text-sm ">Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti, aperiam. Dolor architecto provident distinctio consequatur quos? Exercitationem inventore harum ratione.</p>
                    </div>
                    <div className="w-full text-center ">
                        <span className="text-xl font-bold text-[#bc9cf3] ">CATEGORIES</span>
                        <nav className="pt-3">
                            <li className="list-none"><a className="text-white hover:text-[#bc9cf3] text-sm" href="#">Home</a></li>
                            <li className="list-none"><a className="text-white hover:text-[#bc9cf3] text-sm" href="#">About</a></li>
                            <li className="list-none"><a className="text-white hover:text-[#bc9cf3] text-sm" href="#">Service</a></li>
                            <li className="list-none"><a className="text-white hover:text-[#bc9cf3] text-sm" href="#">Contact</a></li>
                        </nav>
                    </div>
                    <div className="w-full text-center ">
                        <span className="text-xl  font-bold text-[#bc9cf3]">USEFUL LINKS</span>
                        <nav className="pt-3">
                            <li className="list-none"><a className="text-white hover:text-[#bc9cf3] text-sm" href="#">Your Account</a></li>
                            <li className="list-none"><a className="text-white hover:text-[#bc9cf3] text-sm" href="#">Become an Affiliate</a></li>
                            <li className="list-none"><a className="text-white hover:text-[#bc9cf3] text-sm" href="#">Ahipping Rates</a></li>
                            <li className="list-none"><a className="text-white hover:text-[#bc9cf3] text-sm" href="#">Help</a></li>
                        </nav>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Footer