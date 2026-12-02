import Sunglass from "../../public/Image/wallet.jpeg"
import shoe from "../../public/Image/sandals.jpeg"
import EditorsHeroImage from "../../public/Image/EditorsHeroImage.jpeg"
function EditorSection(){
    return(
        <>
        <div className="w-full px-4 py-8 flex flex-col md:flex-row gap-4">
        <div className="w-full md:w-3/4 relative">
        <img src={EditorsHeroImage} alt="this is Editor section hero iamge" className="w-full h-full" />
         <div className="w-full h-full absolute inset-0 bg-black/35 "></div>
        <div className="absolute bottom-0 p-4 sm:p-8 flex flex-col gap-3">
            <span className="text-white text-lg sm:text-xl tracking-wider font-medium ">The Iridescent Era</span>
            <p className="text-xs sm:text-sm text-gray-400 tracking-wider">Lorem ipsum dolor, sit amet consectetur adipisicing elit. Qui, nulla..</p>
            <a href="#" className="text-sky-600 underline underline-offset-4 text-sm sm:text-base font-medium">Shop The Look</a>
        </div>
        </div>
        <div className="w-full md:w-2/5 flex flex-col gap-3 ">
            <div className="w-full h-1/2 relative">
                <img src={Sunglass} alt="this is Sunglass image" className="w-full h-full" />
                 <div className="w-full h-full absolute inset-0 bg-black/35 "></div>
                <div className="absolute bottom-0 p-2 m-4 sm:m-6 bg-white/10 border border-gray-600 text-gray-300 font-medium rounded">
                    <span className="text-sm sm:text-base">Prism shades - $185</span>
                </div>
            </div>
            <div className="w-full h-1/2 relative">
                <img src={shoe} alt="this is shoe image" className="w-full h-full" />
                <div className="w-full h-full absolute inset-0 bg-black/35 "></div>
                <div className="absolute bottom-0 p-2 m-4 sm:m-6 bg-white/10 border border-gray-600 text-gray-300 font-medium rounded">
                    <span className="text-sm sm:text-base">Quantum High-Tops - $320</span>
                </div>
            </div>
        </div>
        </div>
        </>
    )
}
export default EditorSection