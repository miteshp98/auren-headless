import { createBrowserRouter } from "react-router";
import { rootLoader } from "./root";

import App from "../App";
import Home from "../pages/Home";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: App,
        loader: rootLoader,
        children: [{ index: true, Component: Home }],
    },
]);
