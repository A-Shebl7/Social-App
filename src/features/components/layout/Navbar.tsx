import { Avatar, Dropdown, DropdownDivider, DropdownItem } from "flowbite-react";
import { useContext } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { IoLogOutOutline, IoHomeOutline, IoMenu, IoNotificationsOutline, IoPersonOutline, IoSettingsOutline } from "react-icons/io5";
import { authContext } from "../../../context/AuthContext";
import { dropdownItemClass } from "../../../Utilities/dropdown-classes";



export function NavbarCom() {
  const context = useContext(authContext)
  const navigate = useNavigate()
  const { pathname } = useLocation()


  if (!context)
    throw new Error(`Navbar must be provided in context`)
  const { user, setUser, setLogin } = context

  const links = [
    { to: `/feed`, label: `Feed`, icon: IoHomeOutline },
    { to: `/profile/${user?._id}`, label: `Profile`, icon: IoPersonOutline },
    { to: `/notifications`, label: `Notifications`, icon: IoNotificationsOutline },
  ];

  function logOut() {
    localStorage.removeItem(`userToken`)
    localStorage.removeItem(`userData`)
    setLogin(null)
    setUser(null)
    navigate(`/`)
  }

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition ${isActive ? "bg-white text-[#00298d] shadow-sm" : "text-slate-600 hover:text-[#00298d]"
    }`



  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white">
      <div className="container flex h-14 items-center justify-between">
        <NavLink to={`/feed`} className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00298d] text-xs font-extrabold tracking-tighter text-white">
            ROUTE
          </span>
          <span className="hidden text-lg font-bold text-slate-900 sm:block">Route Posts</span>
        </NavLink>

        <nav className="flex gap-1 rounded-full border border-slate-200 bg-slate-50 p-1">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={linkClass}>
              <Icon size={20} />
              <span className="hidden sm:inline">{label}</span>
            </NavLink>
          ))}
        </nav>

        <Dropdown
          arrowIcon={false}
          inline
          className="rounded-2xl bg-white! p-2 shadow-lg"
          label={
            <div className="flex cursor-pointer items-center gap-2 rounded-full border border-slate-200 bg-slate-50 py-1 pe-3 ps-1">
              <Avatar alt="User" img={user?.photo} rounded size="sm" />
              <span className="hidden text-sm font-semibold text-slate-800 sm:block">{user?.username}</span>
              <IoMenu className="text-slate-500" size={18} />
            </div>
          }
        >
          <DropdownItem
            icon={IoPersonOutline}
            className={`${dropdownItemClass} ${pathname.startsWith(`/profile`) ? `bg-slate-100!` : ``}`}
            onClick={() => navigate(`/profile/${user?._id}`)}
          >
            Profile
          </DropdownItem>
          <DropdownItem
            icon={IoSettingsOutline}
            className={`${dropdownItemClass} ${pathname.startsWith(`/settings`) ? `bg-slate-100!` : ``}`}
            onClick={() => navigate(`/settings`)}
          >
            Settings
          </DropdownItem>
          <DropdownDivider className="bg-slate-200!" />
          <DropdownItem
            icon={IoLogOutOutline}
            onClick={logOut}
            className="gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-rose-600! hover:bg-rose-50!"
          >
            Logout
          </DropdownItem>
        </Dropdown>
      </div>
    </header>
  );
}