import { chunkArray } from "../../../utils/chunkArray";
import NavItem from "./NavItem";
import MegaMenuPromotion from "./MegaMenuPromotion";

export default function MegaMenu({ item, isOpen }) {
    const groupedItems = item.items?.filter((child) => child.items?.length > 0);
    const standaloneItems = item.items?.filter((child) => !child.items.length);
    const columns = chunkArray(standaloneItems, 6);

    return (
        <div className={`mega_menu fixed w-full h-fit max-h-150 left-0 z-2 border-y border-border bg-warmIvory text-inkBlack ${isOpen}`}>
            <div className="mega_menu__container w-full grid grid-cols-[1fr_auto]">
                <div className="mega_menu__nav p-6 grid grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))] gap-3 justify-start items-start">

                    {columns.map((column) => {
                        return (
                            <ul key={column[0].id} className="flex flex-col gap-2">
                                {column.map((child) => {
                                    return (
                                        <li key={child.id}>
                                            <NavItem item={child} className="uppercase" />
                                        </li>
                                    );
                                })}
                            </ul>
                        );
                    })}

                    {groupedItems?.map((group) => {
                        return (
                            <div key={group.id} className="flex flex-col gap-2">
                                <NavItem item={group} className="font-bold uppercase w-fi" />

                                <ul className="flex flex-col gap-1">
                                    {group.items?.map((child, index) => (
                                        <li key={child.id}>
                                            <NavItem item={child} className="text-base" />
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        );
                    })}
                </div>
                <div className="mega_menu__promotions">
                    <div className="mega_menu__promotion-list flex items-start justify-end gap-1 w-fit">
                        <MegaMenuPromotion />
                    </div>
                </div>
            </div>
        </div>
    );
}
