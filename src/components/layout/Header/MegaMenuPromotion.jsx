import { Link } from "react-router";

export default function MegaMenuPromotion() {
    return <>
        <div className="mega_menu__promotion-item  relative w-full h-auto">
            <div className="mega_menu__promotion-image">
                <img src="https://cdn.shopify.com/s/files/1/0818/5318/6270/files/Auren_modern_classics__two_denim_looks.png?v=1796323064" alt="collection image" width={400} height={400} />
            </div>

            <div className="mega_menu__promotion-content absolute bottom-3 left-3 text-white">
                <h3 className="mb-3 uppercase font-bold">Modern Classics</h3>
                <Link to={'collections/modern-classics'} className="border font-bold p-1 button-hover">
                    <span className="z-1 relative">Discover</span>
                </Link>
            </div>
        </div>
    </>
}