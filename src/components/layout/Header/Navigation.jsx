import DropdownMenu from "./DropdownMenu";
import MegaMenu from "./MegaMenu";
import NavItem from "./NavItem";

const navigationConfig = {
    Men: "mega",
    New: "dropdown",
};

function Navigation({ items, onHoverDropdown, activeMenu }) {
    return (
        <nav className="header__nav">
            <ul className="header__nav-list flex justify-center items-center">
                {items.map((item) => {
                    const menuType = navigationConfig[item.title];
                    const hasChildren = item.items.length > 0;

                    return (
                        <li
                            key={item.id}
                            className={`header__nav-item relative`}
                            onPointerEnter={() => onHoverDropdown(hasChildren ? item.id : null)}
                            onPointerLeave={() => onHoverDropdown(null)}
                        >
                            <NavItem
                                item={item}
                                className={"block p-3 text-inkBlack uppercase text-base"}
                            />
                            {hasChildren &&
                                (menuType === "mega" ? (
                                    <MegaMenu item={item} isOpen={activeMenu === item.id ? "is-open" : ""} />
                                ) : (
                                    <DropdownMenu
                                        items={item.items}
                                        isOpen={activeMenu === item.id ? "is-open" : ""}
                                    />
                                ))}
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}

export default Navigation;
