import { useState, useEffect } from "react";
import {
  FiUserPlus,
  FiSearch,
  FiTrash2,
  FiCheckCircle,
  FiXCircle,
  FiUsers,
} from "react-icons/fi";

import {
  getVisitors,
  addVisitor,
  approveVisitor,
  rejectVisitor,
  visitorExit,
  deleteVisitor,
} from "../services/visitorService";

function Visitors() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [visitors, setVisitors] = useState([]);
  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    purpose: "",
    flatNumber: "",
  });

  useEffect(() => {
    fetchVisitors();
  }, []);

  const fetchVisitors = async () => {
    const data = await getVisitors();

    setVisitors(data.visitors || data);
  };

  const handleAddVisitor = async () => {
    if (
      !formData.name ||
      !formData.phone ||
      !formData.flatNumber
    )
      return;

    await addVisitor({
      visitorName: formData.name,
      phone: formData.phone,
      purpose: formData.purpose,
      flatNumber: formData.flatNumber,
    });

    fetchVisitors();

    setFormData({
      name: "",
      phone: "",
      purpose: "",
      flatNumber: "",
    });
  };

  const filteredVisitors = visitors.filter(
    (v) =>
      v.visitorName
        ?.toLowerCase()
        .includes(search.toLowerCase()) ||
      v.flatNumber
        ?.toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Visitor Management
        </h1>

        <p className="text-gray-500">
          Manage society visitors
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">
            Total Visitors
          </p>

          <h2 className="text-4xl font-bold mt-2">
            {visitors.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">
            Approved
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-2">
            {
              visitors.filter(
                (v) => v.status === "Approved"
              ).length
            }
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">
            Pending
          </p>

          <h2 className="text-4xl font-bold text-yellow-500 mt-2">
            {
              visitors.filter(
                (v) => v.status === "Pending"
              ).length
            }
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">
            Rejected
          </p>

          <h2 className="text-4xl font-bold text-red-500 mt-2">
            {
              visitors.filter(
                (v) => v.status === "Rejected"
              ).length
            }
          </h2>
        </div>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-xl font-bold mb-4">
          Add Visitor
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="Visitor Name"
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

          <input
            type="text"
            placeholder="Purpose"
            value={formData.purpose}
            onChange={(e) =>
              setFormData({
                ...formData,
                purpose: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          />

        </div>

        <button
          onClick={handleAddVisitor}
          className="mt-5 flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-3 rounded-xl"
        >
          <FiUserPlus />
          Add Visitor
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl shadow">
        <div className="flex items-center gap-3">
          <FiSearch />

          <input
            type="text"
            placeholder="Search Visitor..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full outline-none"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">

          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">Name</th>
              <th className="p-4 text-left">Phone</th>
              <th className="p-4 text-left">Flat</th>
              <th className="p-4 text-left">Purpose</th>
              <th className="p-4 text-left">Status</th>
              <th className="p-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredVisitors.length > 0 ? (
              filteredVisitors.map(
                (visitor) => (
                  <tr
                    key={visitor._id}
                    className="border-b"
                  >
                    <td className="p-4">
                      {visitor.visitorName}
                    </td>

                    <td className="p-4">
                      {visitor.phone}
                    </td>

                    <td className="p-4">
                      {visitor.flatNumber}
                    </td>

                    <td className="p-4">
                      {visitor.purpose}
                    </td>

                    <td className="p-4">
                      {visitor.status}
                    </td>

                    <td className="p-4 flex gap-2">

                      <button
                        onClick={async () => {
                          await approveVisitor(
                            visitor._id,
                            user?.name
                          );
                          fetchVisitors();
                        }}
                        className="bg-green-500 text-white p-2 rounded-lg"
                      >
                        <FiCheckCircle />
                      </button>

                      <button
                        onClick={async () => {
                          await rejectVisitor(
                            visitor._id
                          );
                          fetchVisitors();
                        }}
                        className="bg-yellow-500 text-white p-2 rounded-lg"
                      >
                        <FiXCircle />
                      </button>

                      <button
                        onClick={async () => {
                          await visitorExit(
                            visitor._id
                          );
                          fetchVisitors();
                        }}
                        className="bg-blue-500 text-white px-3 rounded-lg"
                      >
                        Exit
                      </button>

                      <button
                        onClick={async () => {
                          await deleteVisitor(
                            visitor._id
                          );
                          fetchVisitors();
                        }}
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
                    No Visitors Found
                  </h2>

                  <p className="text-gray-500">
                    Add your first visitor.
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

export default Visitors;

