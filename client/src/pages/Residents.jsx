import { useState } from "react";
import {
  FiUsers,
  FiUserPlus,
  FiSearch,
  FiTrash2,
  FiHome,
} from "react-icons/fi";

function Residents() {
  const [residents, setResidents] = useState(
    JSON.parse(localStorage.getItem("residents")) || []
  );

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    flatNumber: "",
    occupancyType: "Owner",
  });

  const addResident = () => {
    if (
      !formData.name ||
      !formData.email ||
      !formData.phone ||
      !formData.flatNumber
    )
      return;

    const newResident = {
      id: Date.now(),
      ...formData,
    };

    const updated = [...residents, newResident];

    setResidents(updated);

    localStorage.setItem(
      "residents",
      JSON.stringify(updated)
    );

    setFormData({
      name: "",
      email: "",
      phone: "",
      flatNumber: "",
      occupancyType: "Owner",
    });
  };

  const deleteResident = (id) => {
    const updated = residents.filter(
      (resident) => resident.id !== id
    );

    setResidents(updated);

    localStorage.setItem(
      "residents",
      JSON.stringify(updated)
    );
  };

  const filteredResidents = residents.filter(
    (resident) =>
      resident.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      resident.flatNumber
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Resident Management
        </h1>

        <p className="text-gray-500">
          Manage society residents
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-5">

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">
            Total Residents
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-2">
            {residents.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">
            Owners
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-2">
            {
              residents.filter(
                (r) =>
                  r.occupancyType === "Owner"
              ).length
            }
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">
            Tenants
          </p>

          <h2 className="text-4xl font-bold text-purple-600 mt-2">
            {
              residents.filter(
                (r) =>
                  r.occupancyType === "Tenant"
              ).length
            }
          </h2>
        </div>

      </div>

      {/* Add Resident */}
      <div className="bg-white p-6 rounded-2xl shadow">

        <div className="flex items-center gap-2 mb-5">
          <FiUserPlus />
          <h2 className="text-xl font-bold">
            Add Resident
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="Resident Name"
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
            type="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value,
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

          <select
            value={formData.occupancyType}
            onChange={(e) =>
              setFormData({
                ...formData,
                occupancyType: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          >
            <option>Owner</option>
            <option>Tenant</option>
          </select>

        </div>

        <button
          onClick={addResident}
          className="mt-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl flex items-center gap-2"
        >
          <FiUserPlus />
          Add Resident
        </button>

      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl shadow">
        <div className="flex items-center gap-3">
          <FiSearch />

          <input
            type="text"
            placeholder="Search Resident..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full outline-none"
          />
        </div>
      </div>

      {/* Residents Table */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Email
              </th>

              <th className="p-4 text-left">
                Phone
              </th>

              <th className="p-4 text-left">
                Flat
              </th>

              <th className="p-4 text-left">
                Type
              </th>

              <th className="p-4 text-left">
                Action
              </th>
            </tr>
          </thead>

          <tbody>

            {filteredResidents.length > 0 ? (
              filteredResidents.map(
                (resident) => (
                  <tr
                    key={resident.id}
                    className="border-b"
                  >
                    <td className="p-4">
                      {resident.name}
                    </td>

                    <td className="p-4">
                      {resident.email}
                    </td>

                    <td className="p-4">
                      {resident.phone}
                    </td>

                    <td className="p-4">
                      {resident.flatNumber}
                    </td>

                    <td className="p-4">
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                        {resident.occupancyType}
                      </span>
                    </td>

                    <td className="p-4">
                      <button
                        onClick={() =>
                          deleteResident(
                            resident.id
                          )
                        }
                        className="bg-red-500 text-white p-2 rounded-lg"
                      >
                        <FiTrash2 />
                      </button>
                    </td>
                  </tr>
                )
              )
            ) : (
              <tr>
                <td
                  colSpan="6"
                  className="text-center py-16"
                >
                  <FiUsers className="mx-auto text-6xl text-gray-300 mb-3" />

                  <h2 className="text-xl font-semibold">
                    No Residents Found
                  </h2>

                  <p className="text-gray-500">
                    Add your first resident.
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

export default Residents;
