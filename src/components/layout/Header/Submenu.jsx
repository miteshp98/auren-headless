import NavItem from "./NavItem";
import { useState } from "react";
import { VscChevronRight } from "react-icons/vsc";

export default function SubMenu({ items, className = "" }) {
    const [activeSubmenu, setActiveSubmenu] = useState(null);

    function handleDropdownHover(id) {
        setActiveSubmenu(id);
    }

    return (
        <div
            className={`absolute border border-border text-inkBlack w-full min-w-48 max-w-64 p-3 ${className} bg-warmIvory z-2`}
        >
            <div className="header__dropdown-container">
                <ul className="header__dropdown-list flex flex-col">
                    {items.map((item) => {
                        const hasChildren = item.items?.length > 0;

                        return (
                            <li
                                key={item.id}
                                className="header__nav-item relative"
                                onPointerEnter={() =>
                                    handleDropdownHover(hasChildren ? item.id : null)
                                }
                                onPointerLeave={() => handleDropdownHover(null)}
                            >
                                <NavItem item={item} className={"block px-[10px] py-[5px] text-base"} />

                                {hasChildren && (
                                    <VscChevronRight className="w-[18px] h-auto absolute right-0 top-[50%] transform-[translateY(-50%)]" />
                                )}
                                {item.items?.length > 0 && (
                                    <SubMenu
                                        items={item.items}
                                        className={`header__sub-dropdown top-0 left-[calc(100%+18px)] ${activeSubmenu === item.id ? "is-open" : ""}`}
                                    />
                                )}
                            </li>
                        );
                    })}
                </ul>
            </div>
        </div>
    );
}
