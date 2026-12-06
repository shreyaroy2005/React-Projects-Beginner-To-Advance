import HeroImage from "../../Image/HeroImage.png"
import HeroBtnIconOne from "../../Image/HeroBtnIconOne.png"
import HeroBtnIconTwo from "../../Image/HeroBtnIconTwo.png"
function Hero() {
    return (
        <section className="w-full h-full">
            <div className="relative w-full h-[650px]">
                <img src={HeroImage} alt="Aurelia website hero image" className="w-full h-full object-fit-cover" />
               <div className="absolute inset-0 bg-linear-to-r from-black/75 via-black/40 to-black/30 sm:to-transparent"></div>
                <div className="absolute mx-0 sm:mx-5 md:mx-10 my-5 sm:my-10 md:my-16 inset-0 w-full commonPadding sm:w-4/5 xl:w-1/2">
                    <div className="flex items-center justify-center sm:justify-start gap-2 mb-4 ">
                        <div className="h-[2px] w-8 bg-[#FFDBD0]"></div>
                        <span className="text-[10px] md:text-xs font-semibold uppercase tracking-[1px] font-jakarta text-[#FFDBD0]">
                            Haute Couture Atelier • Spring / Summer 2025
                        </span>
                    </div>
                    <h2 className="font-didot text-xl sm:text-2xl md:text-5xl text-[#FCF9F8] text-center sm:text-left ">The Architecture of <span className="italic text-[#FFE088]">Grace</span> & <br />
                        Fluid Forms</h2>
                    <p className="mt-5 w-full sm:w-[500px] md:w-[520px] font-jakarta leading-[24px] md:leading-[30px] text-[#DCD9D9] text-xs sm:text-sm md:text-base font-normal text-center sm:text-left">
                        Crafted in numbered editions from certified organic Tuscan silks,
                        structured lightweight virgin wool, and raw combed cashmere.
                        Defined by deliberate restraint and sculptural draping to outlast
                        ephemeral trends.
                    </p>
                    <div className="mt-5 sm:mt-7 flex flex-wrap justify-center sm:justify-start gap-3">
                        <div className="bg-[#9d482e] px-5 md:px-6 py-3 md:py-3.5 transition hover:bg-[#783722] flex items-center gap-1">
                            <span className="font-jakarta text-xs md:text-sm font-medium uppercase tracking-wide text-white">Explore New Season</span>
                            <img src={HeroBtnIconOne} alt="hero button icon" className="w-2.5 h-2.5" />
                        </div>
                        <div className="border border-white/50 bg-white/10 px-5 md:px-6 py-3 md:py-3.5 transition hover:bg-white/20 flex items-center gap-2">
                            <img src={HeroBtnIconTwo} alt="hero button icon" className="w-2.5 h-2.5" />
                            <span className="font-jakarta text-xs md:text-sm font-medium uppercase tracking-wide text-white"> Discover Campaign</span>
                        </div>
                    </div>
                    <div className="bg-[#3030308e] backdrop-blur-lg text-white flex  flex-wrap sm:flex-nowrap items-center justify-between gap-2 w-full md:w-10/12 lg:w-4/5 p-3.5 mt-5 rounded">
                        <div className="w-full text-center border border-white/40 hover:shadow-[0_0_10px_1px_rgba(255,255,255,0.25)] transition-all duration-300 rounded-sm py-2">
                            <p className="font-jakarta text-xs font-bold text-[#DCD9D9]">
                                PROVENANCE
                            </p>
                            <p className="mt-1 font-Playfair text-lg font-medium text-[#FCF9F8]">
                                Florence, Italy                         
                                   </p>
                        </div>

                        <div className="w-full text-center border border-white/40 hover:shadow-[0_0_10px_1px_rgba(255,255,255,0.25)] transition-all duration-300 rounded-sm py-2">
                            <p className="font-jakarta text-xs font-bold text-[#DCD9D9]">
                                EDITION RUN
                            </p>
                            <p className="mt-1 font-Playfair text-lg font-medium text-[#FCF9F8]">
                                100 Numbered
                            </p>
                        </div>

                        <div className="w-full text-center border border-white/40 hover:shadow-[0_0_10px_1px_rgba(255,255,255,0.25)] transition-all duration-300 rounded-sm py-2">
                            <p className="font-jakarta text-xs font-bold text-[#DCD9D9]">
                                MATERIAL
                            </p>
                            <p className="mt-1 font-Playfair text-lg font-medium text-[#FCF9F8]">
                                Tuscan Silk & Wool
                            </p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;
