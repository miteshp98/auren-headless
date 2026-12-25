import { Link } from "react-router";
import Navigation from "./Navigation";
import { CiSearch, CiShoppingCart, CiUser } from "react-icons/ci";
import HeaderIconButton from "./HeaderIconButton";
import { useState } from "react";
import { useContext } from "react";
import { CartContext } from "../../../context/CartContext";

function Header({ menu }) {
    const [activeMenu, setActiveMenu] = useState(null);
    const { setIsCartOpen } = useContext(CartContext);

    function handleDropdownHover(id) {
        setActiveMenu(id);
    }

    return (
        <header className="header font-inter w-full h-max border-b border-border bg-warmIvory">
            <div className="header__container grid auto-cols-fr grid-flow-col gap-2 items-center px-6 w-full">
                <div className="header__logo w-fit self-center justify-self-start">
                    <div className="header__logo-img w-full">
                        <Link to="/" className="block max-w-24">
                            <img
                                className="w-full h-full block object-cover"
                                src="https://cdn.shopify.com/s/files/1/0818/5318/6270/files/auren-logo.svg?v=1796287300"
                                alt="Auren Logo"
                            />
                        </Link>
                    </div>
                </div>

                <div className="header__navigation self-center">
                    <Navigation
                        items={menu?.items ?? []}
                        onHoverDropdown={handleDropdownHover}
                        activeMenu={activeMenu}
                    />
                </div>

                <div className="header__cta self-center w-fit justify-self-end">
                    <div className="header__cta-wrapper flex items-center justify-end text-inkBlack">
                        <HeaderIconButton aria-label="Search">
                            <CiSearch className="w-[26px] h-auto" />
                        </HeaderIconButton>
                        <HeaderIconButton aria-label="Account">
                            <CiUser className="w-[26px] h-auto" />
                        </HeaderIconButton>
                        <HeaderIconButton aria-label="Cart" onClick={() => setIsCartOpen(prev => !prev)}>
                            <CiShoppingCart className="w-[26px] h-auto" />
                            <span className="header__cart-count absolute bg-inkBlack text-white text-center w-[16px] h-[16px] text-xs block rounded-full top-[5px] right-[3px]">
                                0
                            </span>
                        </HeaderIconButton>
                    </div>
                </div>
            </div>

            <div className={`fixed-overlay ${activeMenu === null ? "o-visible" : ""}`}></div>
        </header>
    );
}

export default Header;
