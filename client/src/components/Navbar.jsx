import { FiBell, FiSearch, FiMenu } from "react-icons/fi";
import { Link } from "react-router-dom";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="bg-white h-20 px-6 border-b flex items-center justify-between">

      {/* Left */}
      <div className="flex items-center gap-4">
        <button className="text-2xl text-slate-600">
          <FiMenu />
        </button>

        <h2 className="text-2xl font-bold text-slate-800">
          Dashboard
        </h2>
      </div>

      {/* Center */}
      <div className="hidden md:flex items-center bg-slate-100 px-4 py-2 rounded-xl w-96">
        <FiSearch className="text-slate-500" />

        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none ml-3 w-full"
        />
      </div>

      {/* Right */}
      <div className="flex items-center gap-5">

        {/* Notifications */}
        <button className="relative">
          <FiBell className="text-2xl text-slate-700" />

          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs h-5 w-5 flex items-center justify-center rounded-full">
            3
          </span>
        </button>

        {/* Profile Link */}
        <Link
          to="/profile"
          className="flex items-center gap-3 hover:bg-slate-100 px-3 py-2 rounded-xl transition"
        >

          {user?.profileImage ? (
            <img
              src={user.profileImage}
              alt="Profile"
              className="h-11 w-11 rounded-full object-cover border-2 border-blue-500"
            />
          ) : (
            <div className="h-11 w-11 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white flex items-center justify-center font-bold">
              {user?.name?.charAt(0)?.toUpperCase()}
            </div>
          )}

          <div className="hidden md:block">
            <h3 className="font-semibold text-slate-800">
              {user?.name}
            </h3>

            <p className="text-sm text-slate-500 capitalize">
              {user?.role}
            </p>
          </div>

        </Link>

      </div>
    </div>
  );
}

export default Navbar;