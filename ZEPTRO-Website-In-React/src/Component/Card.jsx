function Card({thumbnail, title, description, price}){
    return(
        <>
        <div className="rounded-2xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#bc9cf3] group hover:scale-105 ease-in-out ">
            <div className="h-48 w-full flex justify-center items-center bg-[#bc9cf3]">
              <img src={thumbnail} alt={title} className="h-40 w-full object-contain " />
            </div>
            <div className="font-serif p-4 border border-[#bc9cf3] rounded-b-2xl h-40 sm:h-50 flex flex-col justify-between items-center ">
              <h2 className="text-sm sm:text-base md:text-lg font-bold mt-1">{title}</h2>
              <p className="text-gray-600 text-xs sm:text-sm mt-2 line-clamp-2">
                {description}
              </p>
              <div className="flex justify-between items-center gap-2 w-full">
                <button className="font-medium text-xs sm:text-sm">${price}</button>
                <button className="font-medium text-xs border-2 border-[#bc9cf3] rounded-3xl py-2 px-4 group-hover:bg-[#bc9cf3] text-[#6b49a6] group-hover:text-white">ADD TO CART</button>
              </div>
            </div>
          </div>
        </>
    )
}
export default Card