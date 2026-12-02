function CategorySection({category}){
    return(
        <>
        <div className="shadow shadow-amber-100 px-3 sm:px-6 py-2 sm:py-4 rounded bg-white/5 hover:shadow-pink-600 hover:text-pink-600 ">
           <h3>
             {category}
           </h3>
        </div>
        </>
    )
}
export default CategorySection