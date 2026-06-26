import { useEffect, useState } from "react";

import {
  getComplaints,
  addComplaint,
  updateComplaintStatus,
  deleteComplaint,
} from "../services/complaintService";

import { FiPlus, FiSearch, FiTrash2, FiAlertCircle } from "react-icons/fi";

function Complaints() {
  const [complaints, setComplaints] = useState([]);

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Electrical",
    residentName: "",
    flatNumber: "",
  });

  useEffect(() => {
    fetchComplaints();
  }, []);

  const fetchComplaints = async () => {
    const data = await getComplaints();
    setComplaints(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addComplaint({
      ...formData,
      status: "Open",
    });

    fetchComplaints();

    setFormData({
      title: "",
      description: "",
      category: "Electrical",
      residentName: "",
      flatNumber: "",
    });
  };

  const filteredComplaints = complaints.filter(
    (item) =>
      item.title?.toLowerCase().includes(search.toLowerCase()) ||
      item.flatNumber?.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">Complaint Management</h1>

        <p className="text-gray-500">Manage and track society complaints</p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-5">
        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">Total Complaints</p>

          <h2 className="text-3xl font-bold mt-2">{complaints.length}</h2>
        </div>

        <div className="bg-yellow-50 p-5 rounded-2xl shadow">
          <p className="text-yellow-600">Pending</p>

          <h2 className="text-3xl font-bold mt-2">
            {complaints.filter((c) => c.status === "Pending").length}
          </h2>
        </div>

        <div className="bg-blue-50 p-5 rounded-2xl shadow">
          <p className="text-blue-600">In Progress</p>

          <h2 className="text-3xl font-bold mt-2">
            {complaints.filter((c) => c.status === "In Progress").length}
          </h2>
        </div>

        <div className="bg-green-50 p-5 rounded-2xl shadow">
          <p className="text-green-600">Resolved</p>

          <h2 className="text-3xl font-bold mt-2">
            {complaints.filter((c) => c.status === "Resolved").length}
          </h2>
        </div>
      </div>

      {/* Add Complaint */}
      <div className="bg-white p-6 rounded-2xl shadow">
        <h2 className="text-xl font-bold mb-4">Add New Complaint</h2>

        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Complaint Title"
            value={formData.title}
            onChange={(e) =>
              setFormData({
                ...formData,
                title: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
            required
          />

          <input
            type="text"
            placeholder="Resident Name"
            value={formData.residentName}
            onChange={(e) =>
              setFormData({
                ...formData,
                residentName: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
            required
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
            required
          />

          <select
            value={formData.category}
            onChange={(e) =>
              setFormData({
                ...formData,
                category: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          >
            <option>Electrical</option>
            <option>Plumbing</option>
            <option>Water</option>
            <option>Cleaning</option>
            <option>Security</option>
            <option>Parking</option>
            <option>Lift</option>
          </select>

          <textarea
            placeholder="Complaint Description"
            rows="4"
            value={formData.description}
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value,
              })
            }
            className="border p-3 rounded-xl md:col-span-2"
            required
          />

          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl flex items-center justify-center gap-2 md:col-span-2">
            <FiPlus />
            Add Complaint
          </button>
        </form>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl shadow">
        <div className="flex items-center gap-3">
          <FiSearch className="text-gray-500" />

          <input
            type="text"
            placeholder="Search complaints..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none"
          />
        </div>
      </div>

      {/* Complaints Table */}
      <div className="bg-white rounded-2xl shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 text-left">Title</th>

              <th className="p-4 text-left">Category</th>

              <th className="p-4 text-left">Flat</th>

              <th className="p-4 text-left">Status</th>

              <th className="p-4 text-left">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredComplaints.length > 0 ? (
              filteredComplaints.map((complaint) => (
                <tr key={complaint._id} className="border-b">
                  <td className="p-4">{complaint.title}</td>

                  <td className="p-4">{complaint.category}</td>

                  <td className="p-4">{complaint.flatNumber}</td>

                  <td className="p-4">
                    <select
                      value={complaint.status}
                      onChange={async (e) => {
                        await updateComplaintStatus(
                          complaint._id,
                          e.target.value,
                        );

                        fetchComplaints();
                      }}
                      className="border px-3 py-2 rounded-lg"
                    >
                      <option>Pending</option>

                      <option>In Progress</option>

                      <option>Resolved</option>
                    </select>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() => alert(complaint.description)}
                      className="bg-blue-500 text-white px-3 py-2 rounded-lg mr-2"
                    >
                      View
                    </button>

                    <button
                      onClick={async () => {
                        await deleteComplaint(complaint._id);

                        fetchComplaints();
                      }}
                      className="bg-red-500 text-white px-3 py-2 rounded-lg"
                    >
                      <FiTrash2 />
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center py-16">
                  <div className="flex flex-col items-center">
                    <FiAlertCircle size={60} className="text-gray-400" />

                    <h2 className="text-xl font-semibold mt-4">
                      No Complaints Found
                    </h2>

                    <p className="text-gray-500">Add your first complaint.</p>
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Complaints;
