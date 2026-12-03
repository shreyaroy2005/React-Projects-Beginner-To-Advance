import HeroImage from "../Image/ZeptroHeroImage.avif"
import "../App.css"
function Hero() {
    return (
        <>
            <div className="m-2 sm:m-4">
                <div className="w-full h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] relative heroImage">
                    <img src={HeroImage} alt="this is my hero image" className="w-full h-full rounded-xl" />

                    <div className="absolute inset-0 flex items-start justify-center flex-col gap-3 sm:gap-6 p-3 sm:p-6">
                        <h1 className="text-white text-sm sm:text-base md:text-xl lg:text-3xl max-w-full sm:max-w-sm font-semibold font-serif">Bold <span className="text-purple-700">Style</span> Designed to Mirror Your Identity</h1>
                        <p className="text-white text-xs sm:text-sm max-w-full sm:max-w-sm">Lorem ipsum dolor sit amet consectetur adipisicing elit. Quasi, delectus obcaecati. Ducimus facere.</p>
                        <div className="flex gap-2.5">
                            <button className="hover:border hover:border-purple-200 hover:text-purple-700  rounded-xl w-32 sm:w-40 py-2 text-white bg-purple-500 hover:bg-transparent text-xs sm:text-sm ">Shop the Callection</button>
                            <button className="border border-purple-200 text-white rounded-xl w-32 sm:w-40 py-2 hover:text-[#894a93] hover:bg-purple-200 text-xs sm:text-sm">View LookBook</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Hero