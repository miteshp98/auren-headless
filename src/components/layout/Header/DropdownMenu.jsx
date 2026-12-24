import SubMenu from "./Submenu";

export default function DropdownMenu({ items, isOpen }) {
    return <SubMenu items={items} className={`header__dropdown ${isOpen}`} />;
}
