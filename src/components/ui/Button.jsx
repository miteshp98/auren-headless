import { Link } from "react-router";

export default function Button({
    children,
    className = "",
    to,
    ...props
}) {
    if (to) {
        return (
            <Link to={to} className={`${className} uppercase text-sm`} {...props}>
                {children}
            </Link>
        );
    }

    return (
        <button className={`${className} uppercase text-sm`} {...props}>
            {children}
        </button>
    );
}