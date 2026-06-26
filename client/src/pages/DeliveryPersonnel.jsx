import { useState } from "react";
import {
  FiPackage,
  FiPlus,
  FiSearch,
  FiTrash2,
} from "react-icons/fi";

function DeliveryPersonnel() {
  const [deliveries, setDeliveries] = useState(
    JSON.parse(localStorage.getItem("deliveries")) || []
  );

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    flatNumber: "",
  });

  const addDelivery = () => {
    if (
      !formData.name ||
      !formData.company ||
      !formData.flatNumber
    )
      return;

    const newDelivery = {
      id: Date.now(),
      ...formData,
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString(),
      status: "Delivered",
    };

    const updated = [...deliveries, newDelivery];

    setDeliveries(updated);

    localStorage.setItem(
      "deliveries",
      JSON.stringify(updated)
    );

    setFormData({
      name: "",
      company: "",
      phone: "",
      flatNumber: "",
    });
  };

  const deleteDelivery = (id) => {
    const updated = deliveries.filter(
      (item) => item.id !== id
    );

    setDeliveries(updated);

    localStorage.setItem(
      "deliveries",
      JSON.stringify(updated)
    );
  };

  const filteredDeliveries = deliveries.filter(
    (item) =>
      item.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      item.company
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      item.flatNumber
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Delivery Personnel
        </h1>

        <p className="text-gray-500">
          Track delivery entries
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-5">

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Total Deliveries
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-2">
            {deliveries.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Today's Deliveries
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-2">
            {deliveries.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Companies
          </p>

          <h2 className="text-4xl font-bold text-purple-600 mt-2">
            {
              new Set(
                deliveries.map(
                  (item) => item.company
                )
              ).size
            }
          </h2>
        </div>

      </div>

      {/* Form */}
      <div className="bg-white p-6 rounded-2xl shadow-sm">

        <h2 className="text-xl font-bold mb-4">
          Add Delivery
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="Delivery Person Name"
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Company (Amazon, Swiggy...)"
            value={formData.company}
            onChange={(e) =>
              setFormData({
                ...formData,
                company: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={(e) =>
              setFormData({
                ...formData,
                phone: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Flat Number"
            value={formData.flatNumber}
            onChange={(e) =>
              setFormData({
                ...formData,
                flatNumber: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          />

        </div>

        <button
          onClick={addDelivery}
          className="mt-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-3 rounded-xl flex items-center gap-2"
        >
          <FiPlus />
          Add Delivery
        </button>

      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3">
          <FiSearch />

          <input
            type="text"
            placeholder="Search deliveries..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full outline-none"
          />
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">
                Name
              </th>
              <th className="p-4 text-left">
                Company
              </th>
              <th className="p-4 text-left">
                Flat
              </th>
              <th className="p-4 text-left">
                Date
              </th>
              <th className="p-4 text-left">
                Status
              </th>
              <th className="p-4 text-left">
                Action
              </th>
            </tr>
          </thead>

          <tbody>

            {filteredDeliveries.length > 0 ? (
              filteredDeliveries.map((item) => (
                <tr
                  key={item.id}
                  className="border-b"
                >
                  <td className="p-4">
                    {item.name}
                  </td>

                  <td className="p-4">
                    {item.company}
                  </td>

                  <td className="p-4">
                    {item.flatNumber}
                  </td>

                  <td className="p-4">
                    {item.date}
                  </td>

                  <td className="p-4">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">
                      {item.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() =>
                        deleteDelivery(item.id)
                      }
                      className="bg-red-500 text-white p-2 rounded-lg"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-16"
                >
                  <FiPackage className="mx-auto text-6xl text-gray-300 mb-4" />

                  <h2 className="text-xl font-semibold">
                    No Deliveries Found
                  </h2>

                  <p className="text-gray-500">
                    Add your first delivery record.
                  </p>
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default DeliveryPersonnel;