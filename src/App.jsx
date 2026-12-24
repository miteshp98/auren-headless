import { Outlet, useLoaderData } from "react-router";
import Header from "./components/layout/Header/Header";
import AnnouncementBar from "./components/layout/AnnouncementBar";
import CartDrawer from "./components/cart/CartDrawer";
import Portal from "./components/ui/Portal";


function App() {
    const { menu } = useLoaderData();

    return (
        <>
            <AnnouncementBar />
            <Header menu={menu} />




            <main>
                <Outlet />
            </main>

            <Portal>
                <CartDrawer />
            </Portal>
        </>
    );
}

export default App;
