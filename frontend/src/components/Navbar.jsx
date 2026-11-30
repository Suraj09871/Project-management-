import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { MdMenu, MdLogout } from "react-icons/md";
import { AuthContext } from "../context/AuthContext";

const Navbar = ({ onMenuClick }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="flex items-center justify-between bg-white border-b border-slate-200 px-4 md:px-6 py-4">
      <div className="flex items-center gap-3">
        <button
          className="md:hidden text-slate-600"
          onClick={onMenuClick}
          aria-label="Open menu"
        >
          <MdMenu size={24} />
        </button>
        <h1 className="text-lg font-semibold text-slate-800">
          Welcome back
          {user?.name ? (
            <span
              onClick={() => navigate("/profile")}
              className="text-blue-600 cursor-pointer hover:underline ml-1"
            >
              {user.name}
            </span>
          ) : (
            ""
          )}
        </h1>
      </div>

      <button
        onClick={handleLogout}
        className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-red-600 transition-colors"
      >
        <MdLogout size={18} />
        <span className="hidden sm:inline">Logout</span>
      </button>
    </header>
  );
};

export default Navbar;
