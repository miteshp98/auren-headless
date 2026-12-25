import { Outlet, useLoaderData } from "react-router";
import Header from "./components/layout/Header/Header";
import AnnouncementBar from "./components/layout/AnnouncementBar";
import CartDrawer from "./components/cart/CartDrawer";
import Portal from "./components/ui/Portal";
import { CartContext } from "./context/CartContext";
import { useState } from "react";


function App() {
    const [isCartOpen, setIsCartOpen] = useState(false);
    const { menu } = useLoaderData();


    return (
        <>
            <AnnouncementBar />


            <CartContext value={{ isCartOpen, setIsCartOpen }}>
                <Header menu={menu} />
                <Portal>
                    <CartDrawer />
                </Portal>
            </CartContext>

            <main>
                <Outlet />
            </main>
        </>
    );
}

export default App;
