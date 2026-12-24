import { NavLink } from "react-router";

export default function NavItem({ item, className = "", style }) {
    return (
        <NavLink className={`link ${className}`} to={new URL(item.url).pathname} style={style}>
            <span>{item.title}</span>
        </NavLink>
    );
}
