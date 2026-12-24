const domain = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;
const storefrontAccessToken = import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const apiVersion = import.meta.env.VITE_SHOPIFY_API_VERSION;

const endpoint = `https://${domain}/api/${apiVersion}/graphql.json`;

export async function shopifyFetch(query, variables = {}) {
    const response = await fetch(endpoint, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "X-Shopify-Storefront-Access-Token": storefrontAccessToken,
        },
        body: JSON.stringify({ query, variables }),
    });

    if (!response.ok) {
        throw new Error(`Shopify API request failed with status ${response.status}`);
    }

    const result = await response.json();

    if (result.errors?.length > 0) {
        throw new Error(result.errors.map((error) => error.message).join(", "));
    }

    return result.data;
}
