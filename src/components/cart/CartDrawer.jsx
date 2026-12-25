import { IoIosCloseCircleOutline } from "react-icons/io";
import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { useLoaderData } from "react-router";
import EmptyCart from "./EmptyCart";


export default function CartDrawer() {
    const { isCartOpen, setIsCartOpen } = useContext(CartContext);


    function closeCart() {
        setIsCartOpen(prev => !prev)
    }

    return (
        <>
            <div className={`cart-backdrop fixed inset-0 z-1 ${isCartOpen ? "is-open" : ""}`}
                onClick={closeCart}
                aria-hidden="true" />

            <aside className={`cart-drawer fixed top-0 right-0 w-full h-full bg-warmIvory border-l border-border max-w-sm z-2 ${isCartOpen ? 'is-open' : ''}`}>
                <div className="cart-drawer__container">
                    <div className="cart-drawer__header p-2 flex items-center justify-between border-b border-border">
                        <div className="cart-drawer__header-content flex items-center justify-start">
                            <h3 className="cart-drawer__title font-semibold font-manrope">
                                Your Bag
                            </h3>
                            <span className="cart-drawer__cart-count text-xs font-medium block mx-2 uppercase self-end text-oliveEarth">0 Items</span>
                        </div>

                        <button className="cart-drawer__close w-[30px] h-[30px] flex items-center justify-center cursor-pointer" onClick={closeCart}>
                            <IoIosCloseCircleOutline className="w-[24px] h-auto" />
                        </button>
                    </div>

                    <div className="cart-drawer__body px-3">
                        <EmptyCart />
                    </div>
                </div>
            </aside >
        </>
    )
}