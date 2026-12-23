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
        setQuotesIndex(quotes[randomNum])
    }
    return (
        <>
            <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center px-4 py-10">
                <div className="max-w-3xl w-full">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center gap-2 bg-[#F2ECE4] text-[#94452C] px-5 py-2 rounded-full mb-6">
                            <Heart size={16} />
                            <span className="text-xs font-semibold tracking-[3px] uppercase">
                                Daily Inspiration
                            </span>
                        </div>
                        <h1 className="text-4xl sm:text-6xl font-serif font-bold text-[#1E1E1E]">
                            Words That <span className="text-[#C86D51]">Inspire.</span>
                        </h1>

                        <p className="text-gray-500 mt-5 text-sm sm:text-base">
                            Find a little inspiration to make your day meaningful.
                        </p>

                    </div>
                    <div className="bg-white rounded-[30px] shadow-[0_15px_60px_rgba(0,0,0,0.06)] border border-[#F2ECE4] p-8 sm:p-14 text-center relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1.5 bg-[#C86D51]"></div>

                        <Quote
                            size={55}
                            className="text-[#C86D51] mx-auto mb-8"
                        />
                        <div className="min-h-[160px] flex flex-col justify-center">
                            {quotesIndex ? (
                                <>
                                    <h2 className="text-2xl sm:text-4xl font-serif leading-relaxed text-[#333333]">
                                        "{quotesIndex.quote}"
                                    </h2>

                                    <p className="text-[#C86D51] font-semibold mt-8 tracking-wide">
                                        — {quotesIndex.author}
                                    </p>
                                </>
                            ) : (
                                <h2 className="text-xl sm:text-2xl text-gray-400 font-serif leading-relaxed">
                                    "Every day is a new opportunity to discover something beautiful."
                                </h2>
                            )}
                        </div>
                        <button onClick={newQuotes}
                            className="mt-12 inline-flex items-center justify-center gap-3 bg-[#94452C] hover:bg-[#A95640] text-white px-9 py-4 rounded-full font-medium transition-all duration-300 hover:shadow-lg hover:-translate-y-1 disabled:opacity-50"
                        >
                            <RefreshCw size={19} />
                            {quotes.length === 0 ? "Loading Quotes..." : "Discover New Quote"}
                        </button>
                    </div>
                    <div className="flex items-center justify-center gap-2 mt-10 text-gray-400 text-sm">
                        <span>Made with</span>
                        <Heart size={14} className="text-[#C86D51] fill-[#C86D51]" />
                        <span>for positive minds.</span>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Quotes;