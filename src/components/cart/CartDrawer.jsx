import { IoIosCloseCircleOutline } from "react-icons/io";



export default function CartDrawer() {
    return (
        <div className="cart-drawer fixed top-0 right-0 w-full h-full bg-warmIvory border-l border-border max-w-sm">
            <div className="cart-drawer__container">
                <div className="cart-drawer__header font-manrope p-2 flex items-center justify-between border-b border-border">
                    <div className="cart-drawer__header-content flex items-center justify-start">
                        <h3 className="cart-drawer__title font-semibold">
                            Your Bag
                        </h3>
                        <span className="cart-drawer__cart-count text-xs font-medium block mx-2">0 Items</span>
                    </div>

                    <button className="cart-drawer__close w-[30px] h-[30px] flex items-center justify-center cursor-pointer">
                        <IoIosCloseCircleOutline className="w-[24px] h-auto" />
                    </button>
                </div>

                <div className="cart-drawer__body">

                </div>
            </div>
        </div>
    )
}