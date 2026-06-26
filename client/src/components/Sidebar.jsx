import {
  Link,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  FiHome,
  FiUsers,
  FiUserCheck,
  FiAlertCircle,
  FiCreditCard,
  FiCalendar,
  FiBell,
  FiBarChart2,
  FiLogOut,
  FiTool,
  FiSettings,
  FiUser,
  FiTruck,
  FiPackage,
  FiActivity,
  FiGrid,
  FiDollarSign,
} from "react-icons/fi";

function Sidebar() {
  const navigate =
    useNavigate();

  const location =
    useLocation();

  const user =
    JSON.parse(
      localStorage.getItem(
        "user"
      )
    ) || {};

  const menus = {
    admin: [
      {
        name: "Dashboard",
        path: "/dashboard",
        icon: <FiHome />,
      },
      {
        name: "Residents",
        path: "/residents",
        icon: <FiUsers />,
      },
      {
        name: "Flats",
        path: "/flats",
        icon: <FiGrid />,
      },
      {
        name: "Visitors",
        path: "/visitors",
        icon: <FiUserCheck />,
      },
      {
        name: "Complaints",
        path: "/complaints",
        icon: <FiAlertCircle />,
      },
      {
        name: "Billing",
        path: "/billing",
        icon: <FiCreditCard />,
      },
      {
        name: "Facilities",
        path: "/facilities",
        icon: <FiCalendar />,
      },
      {
        name: "Notices",
        path: "/notices",
        icon: <FiBell />,
      },
      {
        name: "Polls",
        path: "/polls",
        icon: <FiBarChart2 />,
      },
      {
        name: "Analytics",
        path: "/analytics",
        icon: <FiBarChart2 />,
      },
      {
        name: "Notifications",
        path: "/notifications",
        icon: <FiBell />,
      },
      {
        name: "Settings",
        path: "/settings",
        icon: <FiSettings />,
      },
    ],

    resident: [
      {
        name: "Dashboard",
        path: "/dashboard",
        icon: <FiHome />,
      },
      {
        name: "Profile",
        path: "/profile",
        icon: <FiUser />,
      },
      {
        name: "Family Members",
        path: "/family-members",
        icon: <FiUsers />,
      },
      {
        name: "Vehicles",
        path: "/vehicles",
        icon: <FiTruck />,
      },
      {
        name: "Complaints",
        path: "/complaints",
        icon: <FiAlertCircle />,
      },
      {
        name: "Bills",
        path: "/billing",
        icon: <FiCreditCard />,
      },
      {
        name: "Payments",
        path: "/payments",
        icon: <FiDollarSign />,
      },
      {
        name: "Facilities",
        path: "/facilities",
        icon: <FiCalendar />,
      },
      {
        name: "Visitors",
        path: "/visitors",
        icon: <FiUserCheck />,
      },
      {
        name: "Notices",
        path: "/notices",
        icon: <FiBell />,
      },
      {
        name: "Polls",
        path: "/polls",
        icon: <FiBarChart2 />,
      },
      {
        name: "Notifications",
        path: "/notifications",
        icon: <FiBell />,
      },
    ],

    security: [
      {
        name: "Dashboard",
        path: "/dashboard",
        icon: <FiHome />,
      },
      {
        name: "Visitors",
        path: "/visitors",
        icon: <FiUserCheck />,
      },
      {
        name: "Visitor Logs",
        path: "/visitor-logs",
        icon: <FiUsers />,
      },
      {
        name: "Delivery Personnel",
        path: "/delivery-personnel",
        icon: <FiPackage />,
      },
      {
        name: "Notifications",
        path: "/notifications",
        icon: <FiBell />,
      },
    ],

    maintenance: [
      {
        name: "Dashboard",
        path: "/dashboard",
        icon: <FiHome />,
      },
      {
        name: "Assigned Complaints",
        path: "/complaints",
        icon: <FiTool />,
      },
      {
        name: "Work Progress",
        path: "/work-progress",
        icon: <FiActivity />,
      },
      {
        name: "Notifications",
        path: "/notifications",
        icon: <FiBell />,
      },
    ],
  };

  const logout = () => {
    localStorage.removeItem(
      "token"
    );

    localStorage.removeItem(
      "user"
    );

    navigate(
      "/login",
      {
        replace: true,
      }
    );
  };

  const userMenus =
    menus[user.role] || [];

  return (
    <aside className="w-72 min-h-screen bg-slate-950 text-white flex flex-col shadow-2xl">

      <div className="px-6 py-6 border-b border-slate-800">
        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center font-bold text-xl">
            SS
          </div>

          <div>
            <h1 className="text-2xl font-bold">
              Smart Society
            </h1>

            <p className="text-slate-400 text-sm">
              Management System
            </p>
          </div>

        </div>
      </div>

      <div className="p-5 border-b border-slate-800">

        <div className="flex items-center gap-4">

          <div className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-lg font-bold">
            {user?.name
              ? user.name
                  .charAt(0)
                  .toUpperCase()
              : "U"}
          </div>

          <div>
            <h3 className="font-semibold text-lg">
              {user?.name ||
                "User"}
            </h3>

            <span className="inline-block mt-1 px-3 py-1 rounded-full bg-blue-500/20 text-blue-300 text-xs capitalize">
              {user?.role ||
                "Guest"}
            </span>
          </div>

        </div>

      </div>

      <div className="flex-1 px-4 py-5 overflow-y-auto">

        <p className="text-xs uppercase tracking-widest text-slate-500 mb-3 px-3">
          Navigation
        </p>

        <div className="space-y-2">

          {userMenus.map(
            (item) => (
              <Link
                key={
                  item.name
                }
                to={
                  item.path
                }
                className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-300 ${
                  location.pathname ===
                  item.path
                    ? "bg-gradient-to-r from-blue-600 to-purple-600 shadow-lg"
                    : "hover:bg-slate-800 text-slate-300"
                }`}
              >
                <span className="text-xl">
                  {
                    item.icon
                  }
                </span>

                <span className="font-medium">
                  {
                    item.name
                  }
                </span>
              </Link>
            )
          )}

        </div>

      </div>

      <div className="p-5 border-t border-slate-800">

        <button
          onClick={
            logout
          }
          className="w-full flex items-center justify-center gap-3 bg-red-500 hover:bg-red-600 py-3 rounded-xl font-semibold transition"
        >
          <FiLogOut />
          Logout
        </button>

        <p className="text-center text-xs text-slate-500 mt-4">
          Smart Society
          v1.0
        </p>

      </div>

    </aside>
  );
}

export default Sidebar;