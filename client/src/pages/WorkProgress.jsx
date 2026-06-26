import { useState } from "react";
import {
  FiTool,
  FiPlus,
  FiSearch,
  FiCheckCircle,
  FiClock,
  FiTrash2,
} from "react-icons/fi";

function WorkProgress() {
  const [works, setWorks] = useState(
    JSON.parse(localStorage.getItem("workProgress")) || []
  );

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    complaint: "",
    assignedTo: "",
    progress: "",
  });

  const addWork = () => {
    if (
      !formData.complaint ||
      !formData.assignedTo ||
      !formData.progress
    )
      return;

    const newWork = {
      id: Date.now(),
      ...formData,
      status: "In Progress",
      date: new Date().toLocaleDateString(),
    };

    const updated = [...works, newWork];

    setWorks(updated);

    localStorage.setItem(
      "workProgress",
      JSON.stringify(updated)
    );

    setFormData({
      complaint: "",
      assignedTo: "",
      progress: "",
    });
  };

  const updateStatus = (id) => {
    const updated = works.map((work) =>
      work.id === id
        ? { ...work, status: "Completed" }
        : work
    );

    setWorks(updated);

    localStorage.setItem(
      "workProgress",
      JSON.stringify(updated)
    );
  };

  const deleteWork = (id) => {
    const updated = works.filter(
      (work) => work.id !== id
    );

    setWorks(updated);

    localStorage.setItem(
      "workProgress",
      JSON.stringify(updated)
    );
  };

  const filteredWorks = works.filter(
    (work) =>
      work.complaint
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      work.assignedTo
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Work Progress
        </h1>

        <p className="text-gray-500">
          Track maintenance work updates
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-5">

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Total Tasks
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-2">
            {works.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            In Progress
          </p>

          <h2 className="text-4xl font-bold text-yellow-500 mt-2">
            {
              works.filter(
                (w) => w.status === "In Progress"
              ).length
            }
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Completed
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-2">
            {
              works.filter(
                (w) => w.status === "Completed"
              ).length
            }
          </h2>
        </div>

      </div>

      {/* Form */}
      <div className="bg-white p-6 rounded-2xl shadow-sm">

        <h2 className="text-xl font-bold mb-4">
          Add Work Progress
        </h2>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="Complaint Title"
            value={formData.complaint}
            onChange={(e) =>
              setFormData({
                ...formData,
                complaint: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="Assigned Staff"
            value={formData.assignedTo}
            onChange={(e) =>
              setFormData({
                ...formData,
                assignedTo: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          />

          <textarea
            rows="3"
            placeholder="Work Progress Details"
            value={formData.progress}
            onChange={(e) =>
              setFormData({
                ...formData,
                progress: e.target.value,
              })
            }
            className="border p-3 rounded-xl md:col-span-2"
          />

        </div>

        <button
          onClick={addWork}
          className="mt-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-5 py-3 rounded-xl flex items-center gap-2"
        >
          <FiPlus />
          Add Progress
        </button>

      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3">
          <FiSearch />

          <input
            type="text"
            placeholder="Search work..."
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
                Complaint
              </th>

              <th className="p-4 text-left">
                Staff
              </th>

              <th className="p-4 text-left">
                Date
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Actions
              </th>
            </tr>
          </thead>

          <tbody>

            {filteredWorks.length > 0 ? (
              filteredWorks.map((work) => (
                <tr
                  key={work.id}
                  className="border-b"
                >
                  <td className="p-4">
                    {work.complaint}
                  </td>

                  <td className="p-4">
                    {work.assignedTo}
                  </td>

                  <td className="p-4">
                    {work.date}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        work.status === "Completed"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {work.status}
                    </span>
                  </td>

                  <td className="p-4 flex gap-2">

                    <button
                      onClick={() =>
                        updateStatus(work.id)
                      }
                      className="bg-green-500 text-white p-2 rounded-lg"
                    >
                      <FiCheckCircle />
                    </button>

                    <button
                      onClick={() =>
                        deleteWork(work.id)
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
                  colSpan="5"
                  className="text-center py-16"
                >
                  <FiTool className="mx-auto text-6xl text-gray-300 mb-4" />

                  <h2 className="text-xl font-semibold">
                    No Work Progress Found
                  </h2>

                  <p className="text-gray-500">
                    Add your first maintenance task.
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

export default WorkProgress;