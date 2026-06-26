import { useState } from "react";
import {
  FiHome,
  FiPlus,
  FiTrash2,
  FiSearch,
  FiGrid,
} from "react-icons/fi";

function Flats() {
  const [flats, setFlats] = useState(
    JSON.parse(localStorage.getItem("flats")) || []
  );

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    flatNumber: "",
    block: "",
    floor: "",
    ownerName: "",
    status: "Occupied",
  });

  const addFlat = () => {
    if (
      !formData.flatNumber ||
      !formData.block ||
      !formData.ownerName
    )
      return;

    const newFlat = {
      id: Date.now(),
      ...formData,
    };

    const updated = [...flats, newFlat];

    setFlats(updated);

    localStorage.setItem(
      "flats",
      JSON.stringify(updated)
    );

    setFormData({
      flatNumber: "",
      block: "",
      floor: "",
      ownerName: "",
      status: "Occupied",
    });
  };

  const deleteFlat = (id) => {
    const updated = flats.filter(
      (flat) => flat.id !== id
    );

    setFlats(updated);

    localStorage.setItem(
      "flats",
      JSON.stringify(updated)
    );
  };

  const filteredFlats = flats.filter(
    (flat) =>
      flat.flatNumber
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      flat.ownerName
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Flat Management
        </h1>

        <p className="text-gray-500">
          Manage society flats and occupancy records
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-5">
        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Total Flats
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-2">
            {flats.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Occupied
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-2">
            {
              flats.filter(
                (f) => f.status === "Occupied"
              ).length
            }
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Vacant
          </p>

          <h2 className="text-4xl font-bold text-red-500 mt-2">
            {
              flats.filter(
                (f) => f.status === "Vacant"
              ).length
            }
          </h2>
        </div>
      </div>

      {/* Add Flat */}
      <div className="bg-white p-6 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3 mb-5">
          <FiPlus size={22} />

          <h2 className="text-xl font-bold">
            Add New Flat
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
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

          <input
            type="text"
            placeholder="Block / Wing"
            value={formData.block}
            onChange={(e) =>
              setFormData({
                ...formData,
                block: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Floor"
            value={formData.floor}
            onChange={(e) =>
              setFormData({
                ...formData,
                floor: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Owner Name"
            value={formData.ownerName}
            onChange={(e) =>
              setFormData({
                ...formData,
                ownerName: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          />

          <select
            value={formData.status}
            onChange={(e) =>
              setFormData({
                ...formData,
                status: e.target.value,
              })
            }
            className="border p-3 rounded-xl md:col-span-2"
          >
            <option>Occupied</option>
            <option>Vacant</option>
          </select>
        </div>

        <button
          onClick={addFlat}
          className="mt-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl flex items-center gap-2"
        >
          <FiPlus />
          Add Flat
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3">
          <FiSearch />

          <input
            type="text"
            placeholder="Search Flat..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full outline-none"
          />
        </div>
      </div>

      {/* Flats Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        {filteredFlats.length > 0 ? (
          <table className="w-full">
            <thead className="bg-slate-100">
              <tr>
                <th className="p-4 text-left">
                  Flat No
                </th>

                <th className="p-4 text-left">
                  Block
                </th>

                <th className="p-4 text-left">
                  Floor
                </th>

                <th className="p-4 text-left">
                  Owner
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
              {filteredFlats.map((flat) => (
                <tr
                  key={flat.id}
                  className="border-b"
                >
                  <td className="p-4">
                    {flat.flatNumber}
                  </td>

                  <td className="p-4">
                    {flat.block}
                  </td>

                  <td className="p-4">
                    {flat.floor}
                  </td>

                  <td className="p-4">
                    {flat.ownerName}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        flat.status === "Occupied"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {flat.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() =>
                        deleteFlat(flat.id)
                      }
                      className="bg-red-500 text-white p-2 rounded-lg"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="py-20 text-center">
            <FiGrid className="mx-auto text-6xl text-gray-300 mb-4" />

            <h2 className="text-xl font-semibold">
              No Flats Found
            </h2>

            <p className="text-gray-500 mt-2">
              Add your first flat record.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Flats;