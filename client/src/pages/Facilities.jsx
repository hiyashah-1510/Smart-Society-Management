import { useState, useEffect } from "react";

import { FiCalendar, FiSearch, FiTrash2 } from "react-icons/fi";

import {
  getBookings,
  createBooking,
  cancelBooking,
} from "../services/facilityService";

function Facilities() {
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [bookings, setBookings] = useState([]);

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    facility: "Community Hall",
    date: "",
    time: "",
  });

  const facilities = [
    {
      name: "Community Hall",
      icon: "🏢",
    },
    {
      name: "Swimming Pool",
      icon: "🏊",
    },
    {
      name: "Gymnasium",
      icon: "💪",
    },
    {
      name: "Club House",
      icon: "🏠",
    },
    {
      name: "Garden Area",
      icon: "🌳",
    },
    {
      name: "Sports Court",
      icon: "🎾",
    },
  ];

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    const data = await getBookings();

    setBookings(data);
  };

  const handleBooking = async (e) => {
    e.preventDefault();

    await createBooking({
      residentName: user.name || "Resident",

      flatNumber: user.flatNumber || "N/A",

      facility: formData.facility,

      bookingDate: formData.date,

      timeSlot: formData.time,
    });

    fetchBookings();

    setFormData({
      facility: "Community Hall",
      date: "",
      time: "",
    });
  };

  const handleCancelBooking = async (id) => {
    await cancelBooking(id);

    fetchBookings();
  };

  const filteredBookings = bookings.filter((booking) =>
    booking.facility?.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-8 rounded-3xl text-white">
        <h1 className="text-4xl font-bold">Facility Booking</h1>

        <p className="mt-2 text-white/80">Book and manage society facilities</p>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">Total Facilities</p>

          <h2 className="text-4xl font-bold text-blue-600 mt-2">
            {facilities.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">Total Bookings</p>

          <h2 className="text-4xl font-bold text-green-600 mt-2">
            {bookings.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">Pending Requests</p>

          <h2 className="text-4xl font-bold text-yellow-500 mt-2">
            {bookings.filter((b) => b.status === "Pending").length}
          </h2>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {facilities.map((facility) => (
          <div
            key={facility.name}
            className="bg-white p-5 rounded-2xl shadow hover:shadow-lg transition"
          >
            <div className="text-5xl mb-3">{facility.icon}</div>

            <h3 className="font-bold text-lg">{facility.name}</h3>

            <p className="text-gray-500 text-sm mt-2">Available for booking</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-xl font-bold mb-5">New Booking</h2>

        <form onSubmit={handleBooking} className="grid md:grid-cols-3 gap-4">
          <select
            value={formData.facility}
            onChange={(e) =>
              setFormData({
                ...formData,
                facility: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          >
            {facilities.map((facility) => (
              <option key={facility.name}>{facility.name}</option>
            ))}
          </select>

          <input
            type="date"
            value={formData.date}
            onChange={(e) =>
              setFormData({
                ...formData,
                date: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
            required
          />

          <input
            type="time"
            value={formData.time}
            onChange={(e) =>
              setFormData({
                ...formData,
                time: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
            required
          />

          <button className="md:col-span-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl">
            Book Facility
          </button>
        </form>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow">
        <div className="flex items-center gap-3">
          <FiSearch />

          <input
            type="text"
            placeholder="Search Booking..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <div className="p-5 border-b">
          <h2 className="text-xl font-bold">Booking History</h2>
        </div>

        {filteredBookings.length > 0 ? (
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-4 text-left">Facility</th>

                <th className="p-4 text-left">Date</th>

                <th className="p-4 text-left">Time</th>

                <th className="p-4 text-left">Status</th>

                <th className="p-4 text-left">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredBookings.map((booking) => (
                <tr key={booking._id} className="border-b">
                  <td className="p-4">{booking.facility}</td>

                  <td className="p-4">
                    {new Date(booking.bookingDate).toLocaleDateString()}
                  </td>

                  <td className="p-4">{booking.timeSlot}</td>

                  <td className="p-4">
                    <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm">
                      {booking.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => handleCancelBooking(booking._id)}
                      className="bg-red-500 text-white px-3 py-2 rounded-lg flex items-center gap-2"
                    >
                      <FiTrash2 />
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="py-16 text-center">
            <FiCalendar className="text-6xl text-gray-300 mx-auto mb-4" />

            <h2 className="text-xl font-semibold">No Bookings Found</h2>

            <p className="text-gray-500">Book your first facility.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Facilities;