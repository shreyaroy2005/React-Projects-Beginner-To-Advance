
import "../App.css"

function LogoMarquee() {
  return (
    <>
      <div className="w-full overflow-hidden bg-[#ddcff5]  my-5 sm:my-10 whitespace-nowrap group ">
        <div className="inline-block marqueeContent py-3 sm:py-4.5">
          <span className="logo">airbnb</span>
          <span className="logo">NETFLIX</span>
          <span className="logo">Google</span>
          <span className="logo"># slack</span>
          <span className="logo">ebay</span>
          <span className="logo">UBER</span>

          <span className="logo">airbnb</span>
          <span className="logo">NETFLIX</span>
          <span className="logo">Google</span>
          <span className="logo"># slack</span>
          <span className="logo">ebay</span>
          <span className="logo">UBER</span>
        </div>
      </div>
    </>
  );
};

export default LogoMarquee;