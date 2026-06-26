import { useState } from "react";
import {
  FiUsers,
  FiSearch,
  FiLogIn,
  FiLogOut,
} from "react-icons/fi";

function VisitorLogs() {
  const [search, setSearch] = useState("");

  const [logs, setLogs] = useState(
    JSON.parse(localStorage.getItem("visitors")) || []
  );

  const markExit = (id) => {
    const updated = logs.map((visitor) =>
      visitor.id === id
        ? {
            ...visitor,
            status: "Exited",
            exitTime: new Date().toLocaleTimeString(),
          }
        : visitor
    );

    setLogs(updated);

    localStorage.setItem(
      "visitors",
      JSON.stringify(updated)
    );
  };

  const filteredLogs = logs.filter(
    (visitor) =>
      visitor.name
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      visitor.flatNumber
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Visitor Logs
        </h1>

        <p className="text-gray-500">
          Track visitor entry and exit records
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-5">

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Total Visitors
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-2">
            {logs.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Currently Inside
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-2">
            {
              logs.filter(
                (v) => v.status !== "Exited"
              ).length
            }
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow-sm">
          <p className="text-gray-500">
            Exited
          </p>

          <h2 className="text-4xl font-bold text-red-500 mt-2">
            {
              logs.filter(
                (v) => v.status === "Exited"
              ).length
            }
          </h2>
        </div>

      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl shadow-sm">
        <div className="flex items-center gap-3">
          <FiSearch />

          <input
            type="text"
            placeholder="Search visitor..."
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
                Visitor
              </th>

              <th className="p-4 text-left">
                Flat
              </th>

              <th className="p-4 text-left">
                Purpose
              </th>

              <th className="p-4 text-left">
                Entry Date
              </th>

              <th className="p-4 text-left">
                Exit Time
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

            {filteredLogs.length > 0 ? (
              filteredLogs.map((visitor) => (
                <tr
                  key={visitor.id}
                  className="border-b"
                >
                  <td className="p-4">
                    {visitor.name}
                  </td>

                  <td className="p-4">
                    {visitor.flatNumber}
                  </td>

                  <td className="p-4">
                    {visitor.purpose}
                  </td>

                  <td className="p-4">
                    {visitor.date}
                  </td>

                  <td className="p-4">
                    {visitor.exitTime || "-"}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm ${
                        visitor.status === "Exited"
                          ? "bg-red-100 text-red-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {visitor.status === "Exited"
                        ? "Exited"
                        : "Inside"}
                    </span>
                  </td>

                  <td className="p-4">
                    {visitor.status !== "Exited" && (
                      <button
                        onClick={() =>
                          markExit(visitor.id)
                        }
                        className="bg-red-500 text-white px-3 py-2 rounded-lg flex items-center gap-2"
                      >
                        <FiLogOut />
                        Exit
                      </button>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  className="text-center py-16"
                >
                  <FiUsers className="mx-auto text-6xl text-gray-300 mb-4" />

                  <h2 className="text-xl font-semibold">
                    No Visitor Logs Found
                  </h2>

                  <p className="text-gray-500 mt-2">
                    Visitor records will appear here.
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

export default VisitorLogs;