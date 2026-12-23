import { useContext } from "react";
import { NavLink } from "react-router-dom";
import { IoBookmarkOutline, IoGlobeOutline, IoNewspaperOutline, IoSparklesOutline } from "react-icons/io5";
import { authContext } from "../../../context/AuthContext";

export default function SideBar() {
    const context = useContext(authContext)
    const user = context?.user

    const items = [
        { label: `Feed`, icon: IoNewspaperOutline, to: `/feed`, ready: true },
        { label: `My Posts`, icon: IoSparklesOutline, to: `/profile/${user?._id}`, ready: true },
        { label: `Community`, icon: IoGlobeOutline, to: `/community`, ready: false },
        { label: `Saved`, icon: IoBookmarkOutline, to: `/saved`, ready: false },
    ];

    const linkClass = ({ isActive }: { isActive: boolean }) =>
        `flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition ${isActive ? "bg-blue-50 text-[#00298d]" : "text-slate-700 hover:bg-slate-50"
        }`
    const baseClass = `flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition`
    return (
        <aside className="sticky top-20 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <nav className="flex flex-col gap-1">
                {items.map(({ label, icon: Icon, to, ready }) => (
                    <NavLink
                        key={label}
                        to={to}
                        onClick={(e) => { if (!ready) e.preventDefault() }}
                        className={ready ? linkClass : () => `${baseClass} cursor-default text-slate-700 hover:bg-slate-50`}
                    >
                        <Icon size={20} />
                        {label}
                    </NavLink>
                ))}
            </nav>
        </aside>
    )
}