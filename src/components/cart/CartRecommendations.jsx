import { Link } from "react-router";
import { IoChevronForwardOutline } from "react-icons/io5";

export default function CartRecommendations({ collection }) {
    return (
        <Link className="cart-drawer__recommendation-link flex items-center gap-3 py-3 relative border-b border-border" to={`collections/${collection?.handle}`}>
            <div>
                <img src={collection?.image.url} alt={collection?.image.altText} loading="lazy" width={500} className="aspect-square object-cover w-[60px]" />
            </div>

            <div className="cart-drawer__recommendation-content">
                <h3 className="text-xs font-bold">{collection?.title}</h3>
            </div>


            <IoChevronForwardOutline className="w-[18px] h-auto absolute right-0" />
        </Link>
    )
}