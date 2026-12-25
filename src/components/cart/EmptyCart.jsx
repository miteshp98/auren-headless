import { useState, useEffect } from "react"
import { GET_COLLECTION } from "../../graphql/queries/collection"
import { shopifyFetch } from "../../lib/shopify"
import CartRecommendations from "./CartRecommendations";
import Button from "../ui/Button";

async function fetchCollection(params) {
    return await shopifyFetch(GET_COLLECTION, { handle: params })
}

export default function EmptyCart() {
    const [collections, setCollections] = useState([]);


    useEffect(() => {
        async function runAll() {
            const handles = [
                'best-sellers',
                'new-arrivals',
                'trending'
            ];

            try {
                const results = await Promise.allSettled(handles.map(handle => fetchCollection(handle)))
                const successfulCollections = results.filter(result => result.status === 'fulfilled').map(result => result.value).filter(collection => collection?.collection)
                setCollections(successfulCollections);
            } catch (error) {
                console.error(error)
            }
        }
        runAll();
    }, [])


    return (
        <div className="cart-drawer__empty">
            <div className="cart-drawer__empty-content flex flex-col items-center justify-center py-8 border-b border-border">
                <h3 className="font-manrope font-extrabold text-2xl mb-5">Your Cart is Empty</h3>
                <p className="text-xs mb-1">Let us help!</p>
                <p className="text-xs">What are you looking for?</p>
            </div>

            <div className="cart-drawer__recommendations">
                <ul className="cart-drawer__recommendations-list">
                    {collections?.map((data) => {
                        const collection = data?.collection

                        return (
                            collection &&
                            <li key={collection.id}>
                                <CartRecommendations collection={collection} />
                            </li>
                        )
                    })}
                </ul>
            </div>

            <div className="cart-drawer__cta my-5">
                <Button to={`collections/shop`} className="w-full bg-inkBlack text-warmIvory block text-center p-[5px] font-medium hover:bg-oliveEarth transition-colors duration-250 ease">
                    Shop All Products
                </Button>
            </div>
        </div>
    )
}