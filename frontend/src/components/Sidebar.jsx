import { NavLink } from "react-router-dom";
import {
  MdDashboard,
  MdFolder,
  MdViewKanban,
  MdClose,
  MdPerson,
} from "react-icons/md";

const Sidebar = ({ isOpen, closeSidebar }) => {
  const linkClasses =
    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors";
  const activeClasses = "bg-blue-600 text-white";
  const inactiveClasses = "text-slate-600 hover:bg-blue-50 hover:text-blue-700";

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-20 md:hidden"
          onClick={closeSidebar}
        ></div>
      )}

      <aside
        className={`fixed md:static top-0 left-0 h-full w-64 bg-white border-r border-slate-200 z-30 transform transition-transform duration-200 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200">
          <span className="text-xl font-bold text-blue-600">PM Tool</span>
          <button className="md:hidden text-slate-500" onClick={closeSidebar}>
            <MdClose size={22} />
          </button>
        </div>

        <nav className="flex flex-col gap-1 px-3 py-4">
          <NavLink
            to="/"
            end
            onClick={closeSidebar}
            className={({ isActive }) =>
              `${linkClasses} ${isActive ? activeClasses : inactiveClasses}`
            }
          >
            <MdDashboard size={20} />
            Dashboard
          </NavLink>

          <NavLink
            to="/projects"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `${linkClasses} ${isActive ? activeClasses : inactiveClasses}`
            }
          >
            <MdFolder size={20} />
            Projects
          </NavLink>

          <NavLink
            to="/kanban"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `${linkClasses} ${isActive ? activeClasses : inactiveClasses}`
            }
          >
            <MdViewKanban size={20} />
            Kanban Board
          </NavLink>

          <NavLink
            to="/profile"
            onClick={closeSidebar}
            className={({ isActive }) =>
              `${linkClasses} ${isActive ? activeClasses : inactiveClasses}`
            }
          >
            <MdPerson size={20} />
            Profile
          </NavLink>
        </nav>
      </aside>
    </>
  );
};


export default Sidebar;
