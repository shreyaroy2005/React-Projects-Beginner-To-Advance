import HeroImage from "../../public/Image/heroImage.jpeg"
function HeroSection(){
    return(
        <>
        <div className="w-full h-[350px] sm:h-100 md:h-[550px] lg:h-[650px] relative">
            <img src={HeroImage} alt="This Is My Hero Image" className="w-full h-full" />
            <div className="w-full h-full bg-black/30 absolute inset-0"></div>
            <div className="absolute inset-0 flex items-center justify-center flex-col text-center gap-6">
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold">
                    New Season.
                    <br />
                    New Statement.
                </h2>
                <button className="px-4 md:px-5 lg:px-6 py-2 lg:py-2.5 rounded-xl bg-linear-to-r from-sky-600 via-pink-500 to-sky-600 text-black text-sm md:text-base font-medium">Shop Now</button>
            </div>
        </div>
        </>
    )
}
export default HeroSection