export default function HeaderIconButton({ children, className = "", ...props }) {
    return (
        <button
            type="button"
            className={`w-[40px] h-[40px] flex items-center justify-center cursor-pointer relative ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}
