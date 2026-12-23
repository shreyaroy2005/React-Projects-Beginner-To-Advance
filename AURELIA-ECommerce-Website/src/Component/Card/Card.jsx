import Wishlist from "../../Image/WishlistIcon.png"
import AddToCard from "../../Image/AddToCard.png"
import CardStarIcon from "../../Image/CardStarIcon.png"
import { Link } from "react-router-dom";
function Card({ name, image, material, originalPrice, price, reviews, rating, badge, id }) {
  return (
    <>
      <Link to={`/ProductDetails/${id}`}>
        <div className="bg-[#F6F3F2] w-full h-full">
          <div className="relative h-72 w-full">
            <img
              src={image}
              alt={name}
              className="w-full h-full bject-fit-cover"
            />

            <span className="absolute top-2 left-2 bg-[#735C00] text-[#FFFFFF] px-2 py-1 text-[10px] md:text-xs uppercase font-jakarta font-black ">
              {badge}
            </span>

            <button className="absolute top-2 right-2 bg-white flex items-center justify-center rounded-full w-7 h-7">
              <img src={Wishlist} alt="this is card wishlish" className="w-3 h-3" />
            </button>
          </div>

          <div className="p-3">

            <div className="flex justify-between items-center">
              <p className="text-[10px] md:text-xs tracking-wide uppercase font-bold font-jakarta text-[#55433E]">
                {material}
              </p>

              <div className="flex items-center gap-1">
                <img src={CardStarIcon} alt="this card star icon" className="w-3 h-3" />
                <span className="text-[#55433E] text-[10px] md:text-xs">{rating} ({reviews})</span>
              </div>
            </div>

            <h4 className="font-didot text-base md:text-lg text-[#1B1B1C] mt-1">
              {name}
            </h4>

            <div className="flex justify-between items-center mt-3">
              <div className="flex items-center gap-2">
                <p className="font-Playfair font-semibold text-xs text-[#94452C] line-through">
                  ${originalPrice}
                </p>
                <p className="font-Playfair text-[#1B1B1C] font-semibold text-lg">
                  ${price}
                </p>
              </div>

              <button className="text-[#94452C] text-lg">
                <img src={AddToCard} alt="this is add to card button" />
              </button>
            </div>

          </div>
        </div>
      </Link>
    </>
  );
}

export default Card;
