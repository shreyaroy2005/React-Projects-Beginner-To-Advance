import { useEffect, useState } from "react";
import { Quote, RefreshCw, Heart } from "lucide-react";
function Quotes() {
    const [quotes, setQuotes] = useState([]);
    const [quotesIndex, setQuotesIndex] = useState(null);
    useEffect(() => {
        async function getApi() {
            const res = await fetch("https://dummyjson.com/quotes");
            const data = await res.json();
            setQuotes(data.quotes);
        }
        getApi();
    }, [quotes])
    function newQuotes() {
        const randomNum = Math.floor(Math.random() * quotes.length);
        setQuotesIndex(quotes[randomNum]);
    }
    return (
        <>
            <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-4 sm:px-6 md:px-8 py-10 sm:py-14">
                <div className="max-w-3xl w-full mx-auto">
                    <div className="text-center mb-8 sm:mb-10 md:mb-12">

                        <div className="inline-flex items-center gap-2 bg-[#F2ECE4] text-[#94452C] px-4 sm:px-5 py-2 rounded-full mb-5 sm:mb-6">

                            <Heart size={15} />

                            <span className="text-[10px] sm:text-xs font-semibold tracking-[2px] sm:tracking-[3px] uppercase">
                                Daily Inspiration
                            </span>

                        </div>

                        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-[#1E1E1E] leading-tight">
                            Words That <span className="text-[#C86D51]">Inspire.</span>
                        </h1>

                        <p className="text-gray-500 mt-4 sm:mt-5 text-xs sm:text-sm md:text-base px-2">
                            Find a little inspiration to make your day meaningful.
                        </p>

                    </div>
                    <div className="bg-white rounded-2xl sm:rounded-3xl shadow-[0_15px_60px_rgba(0,0,0,0.06)] border border-[#F2ECE4] p-5 sm:p-8 md:p-12 lg:p-14 text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 sm:h-1.5 bg-[#C86D51]"></div>
                        <Quote size={40} className="text-[#C86D51] mx-auto mb-6 sm:mb-8 sm:w-12 sm:h-12 md:w-14 md:h-14" />
                        <div className="min-h-[150px] sm:min-h-[170px] md:min-h-[180px] flex flex-col justify-center">
                            {quotesIndex ? (
                                <>
                                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-serif leading-relaxed text-[#333333] break-words">
                                        "{quotesIndex.quote}"
                                    </h2>

                                    <p className="text-[#C86D51] font-semibold mt-6 sm:mt-8 tracking-wide text-sm sm:text-base">
                                        — {quotesIndex.author}
                                    </p>
                                </>
                            ) : (
                                <h2 className="text-lg sm:text-xl md:text-2xl text-gray-400 font-serif leading-relaxed">
                                    "Every day is a new opportunity to discover something beautiful."
                                </h2>
                            )}
                        </div>

                        <button
                            onClick={newQuotes}
                            disabled={quotes.length === 0}
                            className="mt-8 sm:mt-10 md:mt-12 inline-flex items-center justify-center gap-2 bg-[#94452C] hover:bg-[#A95640] text-white px-5 sm:px-6 md:px-8 py-2.5 sm:py-3 text-xs sm:text-sm md:text-base rounded-full font-medium transition-all duration-300 hover:shadow-lg hover:-translate-y-1 active:scale-95 disabled:opacity-50"
                        >

                            <RefreshCw size={16} />

                            Discover New Quote

                        </button>
                    </div>
                    <div className="flex items-center justify-center gap-2 mt-7 sm:mt-10 text-gray-400 text-xs sm:text-sm">
                        <span>Made with</span>
                        <Heart size={13} className="text-[#C86D51] fill-[#C86D51]" />
                        <span>for positive minds.</span>

                    </div>

                </div>
            </div>
        </>
    )
}
export default Quotes;