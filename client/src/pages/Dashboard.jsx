import {
  FiUsers,
  FiUserCheck,
  FiAlertCircle,
  FiDollarSign,
  FiBell,
  FiCalendar,
} from "react-icons/fi";

function Dashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* Main Content */}
      <div className="flex-1">

        <div className="p-6 space-y-8">

          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-8 text-white shadow-lg">
            <h1 className="text-4xl font-bold">
              Welcome Back, {user?.name} 👋
            </h1>

            <p className="mt-2 text-white/80">
              Manage residents, visitors, complaints, billing and society
              activities from one place.
            </p>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

            <div className="bg-white rounded-3xl shadow-sm p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500">Residents</p>
                  <h2 className="text-4xl font-bold mt-2">150</h2>
                </div>

                <div className="h-14 w-14 rounded-2xl bg-blue-100 flex items-center justify-center">
                  <FiUsers size={28} className="text-blue-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500">Visitors Today</p>
                  <h2 className="text-4xl font-bold mt-2">32</h2>
                </div>

                <div className="h-14 w-14 rounded-2xl bg-green-100 flex items-center justify-center">
                  <FiUserCheck size={28} className="text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500">Complaints</p>
                  <h2 className="text-4xl font-bold mt-2">8</h2>
                </div>

                <div className="h-14 w-14 rounded-2xl bg-red-100 flex items-center justify-center">
                  <FiAlertCircle size={28} className="text-red-600" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl shadow-sm p-6">
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-gray-500">Revenue</p>
                  <h2 className="text-4xl font-bold mt-2">₹75,000</h2>
                </div>

                <div className="h-14 w-14 rounded-2xl bg-yellow-100 flex items-center justify-center">
                  <FiDollarSign size={28} className="text-yellow-600" />
                </div>
              </div>
            </div>

          </div>

          {/* Activities & Notifications */}
          <div className="grid lg:grid-cols-3 gap-6">

            {/* Activities */}
            <div className="lg:col-span-2 bg-white rounded-3xl shadow-sm p-6">

              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">
                  Recent Activities
                </h2>

                <button className="text-blue-600 font-semibold">
                  View All
                </button>
              </div>

              <div className="space-y-4">

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                  <FiAlertCircle className="text-red-500" />
                  <p>Complaint submitted by Flat A-102</p>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                  <FiUserCheck className="text-green-500" />
                  <p>Visitor approved for Flat B-204</p>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                  <FiDollarSign className="text-yellow-500" />
                  <p>Maintenance payment received</p>
                </div>

                <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl">
                  <FiCalendar className="text-blue-500" />
                  <p>Community Hall booked for Sunday</p>
                </div>

              </div>

            </div>

            {/* Notifications */}
            <div className="bg-white rounded-3xl shadow-sm p-6">

              <h2 className="text-2xl font-bold mb-6">
                Notifications
              </h2>

              <div className="space-y-4">

                <div className="p-4 rounded-2xl bg-blue-50">
                  <div className="flex items-center gap-3">
                    <FiBell className="text-blue-600" />
                    <span>New Visitor Request</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-yellow-50">
                  <div className="flex items-center gap-3">
                    <FiBell className="text-yellow-600" />
                    <span>3 Pending Complaints</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-green-50">
                  <div className="flex items-center gap-3">
                    <FiBell className="text-green-600" />
                    <span>Maintenance Payment Received</span>
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;