import {
  FiUsers,
  FiHome,
  FiUserCheck,
  FiAlertCircle,
  FiDollarSign,
  FiCalendar,
  FiTrendingUp,
} from "react-icons/fi";

function Analytics() {
  const residents =
    JSON.parse(localStorage.getItem("residents")) || [];

  const flats =
    JSON.parse(localStorage.getItem("flats")) || [];

  const visitors =
    JSON.parse(localStorage.getItem("visitors")) || [];

  const complaints =
    JSON.parse(localStorage.getItem("complaints")) || [];

  const bills =
    JSON.parse(localStorage.getItem("bills")) || [];

  const bookings =
    JSON.parse(localStorage.getItem("facilityBookings")) || [];

  const occupiedFlats = flats.filter(
    (flat) => flat.status === "Occupied"
  ).length;

  const totalRevenue = bills
    .filter((bill) => bill.status === "Paid")
    .reduce(
      (total, bill) => total + Number(bill.amount || 0),
      0
    );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Analytics Dashboard
        </h1>

        <p className="text-gray-500">
          Society reports and statistics
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between">
            <div>
              <p className="text-gray-500">
                Total Residents
              </p>

              <h2 className="text-4xl font-bold mt-2">
                {residents.length}
              </h2>
            </div>

            <FiUsers
              size={35}
              className="text-blue-600"
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between">
            <div>
              <p className="text-gray-500">
                Total Flats
              </p>

              <h2 className="text-4xl font-bold mt-2">
                {flats.length}
              </h2>
            </div>

            <FiHome
              size={35}
              className="text-purple-600"
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between">
            <div>
              <p className="text-gray-500">
                Occupied Flats
              </p>

              <h2 className="text-4xl font-bold mt-2">
                {occupiedFlats}
              </h2>
            </div>

            <FiTrendingUp
              size={35}
              className="text-green-600"
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between">
            <div>
              <p className="text-gray-500">
                Visitors
              </p>

              <h2 className="text-4xl font-bold mt-2">
                {visitors.length}
              </h2>
            </div>

            <FiUserCheck
              size={35}
              className="text-yellow-500"
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between">
            <div>
              <p className="text-gray-500">
                Complaints
              </p>

              <h2 className="text-4xl font-bold mt-2">
                {complaints.length}
              </h2>
            </div>

            <FiAlertCircle
              size={35}
              className="text-red-500"
            />
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between">
            <div>
              <p className="text-gray-500">
                Revenue
              </p>

              <h2 className="text-4xl font-bold mt-2 text-green-600">
                ₹{totalRevenue}
              </h2>
            </div>

            <FiDollarSign
              size={35}
              className="text-green-600"
            />
          </div>
        </div>

      </div>

      {/* Additional Reports */}
      <div className="grid lg:grid-cols-2 gap-6">

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <h2 className="text-xl font-bold mb-5">
            Complaint Overview
          </h2>

          <div className="space-y-4">

            <div className="flex justify-between">
              <span>Total Complaints</span>

              <span className="font-bold">
                {complaints.length}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Resolved</span>

              <span className="font-bold text-green-600">
                {
                  complaints.filter(
                    (c) =>
                      c.status === "Resolved"
                  ).length
                }
              </span>
            </div>

            <div className="flex justify-between">
              <span>Pending</span>

              <span className="font-bold text-yellow-500">
                {
                  complaints.filter(
                    (c) =>
                      c.status !== "Resolved"
                  ).length
                }
              </span>
            </div>

          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm">
          <h2 className="text-xl font-bold mb-5">
            Facility Usage
          </h2>

          <div className="space-y-4">

            <div className="flex justify-between">
              <span>Total Bookings</span>

              <span className="font-bold">
                {bookings.length}
              </span>
            </div>

            <div className="flex justify-between">
              <span>Approved</span>

              <span className="font-bold text-green-600">
                {
                  bookings.filter(
                    (b) =>
                      b.status === "Approved"
                  ).length
                }
              </span>
            </div>

            <div className="flex justify-between">
              <span>Pending</span>

              <span className="font-bold text-yellow-500">
                {
                  bookings.filter(
                    (b) =>
                      b.status === "Pending"
                  ).length
                }
              </span>
            </div>

          </div>
        </div>

      </div>

      {/* Recent Activity */}
      <div className="bg-white p-6 rounded-2xl shadow-sm">

        <h2 className="text-xl font-bold mb-5">
          Recent Activity
        </h2>

        <div className="space-y-4">

          <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
            <FiAlertCircle className="text-red-500" />

            <p>
              {complaints.length} complaints registered
            </p>
          </div>

          <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
            <FiUserCheck className="text-green-500" />

            <p>
              {visitors.length} visitors recorded
            </p>
          </div>

          <div className="flex items-center gap-3 p-4 bg-slate-50 rounded-xl">
            <FiCalendar className="text-blue-500" />

            <p>
              {bookings.length} facility bookings made
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Analytics;