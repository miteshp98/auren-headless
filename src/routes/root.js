import { shopifyFetch } from "../lib/shopify";
import { GET_MENU } from "../graphql/queries/menu";

export async function rootLoader() {
    const data = await shopifyFetch(GET_MENU, { handle: "main-menu" });

    return { menu: data.menu };
}

