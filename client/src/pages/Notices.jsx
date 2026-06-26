import { useState } from "react";
import {
  FiBell,
  FiPlus,
  FiTrash2,
  FiSearch,
  FiFileText,
} from "react-icons/fi";

function Notices() {
  const [notices, setNotices] = useState(
    JSON.parse(localStorage.getItem("notices")) || []
  );

  const [search, setSearch] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    date: "",
  });

  const addNotice = () => {
    if (
      !formData.title ||
      !formData.description ||
      !formData.date
    )
      return;

    const newNotice = {
      id: Date.now(),
      ...formData,
    };

    const updated = [...notices, newNotice];

    setNotices(updated);

    localStorage.setItem(
      "notices",
      JSON.stringify(updated)
    );

    setFormData({
      title: "",
      description: "",
      date: "",
    });
  };

  const deleteNotice = (id) => {
    const updated = notices.filter(
      (notice) => notice.id !== id
    );

    setNotices(updated);

    localStorage.setItem(
      "notices",
      JSON.stringify(updated)
    );
  };

  const filteredNotices = notices.filter(
    (notice) =>
      notice.title
        .toLowerCase()
        .includes(search.toLowerCase()) ||
      notice.description
        .toLowerCase()
        .includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold">
          Notice Management
        </h1>

        <p className="text-gray-500">
          Publish notices and announcements
        </p>
      </div>

      {/* Stats */}
      <div className="grid md:grid-cols-3 gap-5">

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">
            Total Notices
          </p>

          <h2 className="text-4xl font-bold text-blue-600 mt-2">
            {notices.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">
            Published This Month
          </p>

          <h2 className="text-4xl font-bold text-green-600 mt-2">
            {notices.length}
          </h2>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <p className="text-gray-500">
            Active Notices
          </p>

          <h2 className="text-4xl font-bold text-purple-600 mt-2">
            {notices.length}
          </h2>
        </div>

      </div>

      {/* Add Notice */}
      <div className="bg-white p-6 rounded-2xl shadow">

        <div className="flex items-center gap-2 mb-5">
          <FiPlus />
          <h2 className="text-xl font-bold">
            Publish Notice
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-4">

          <input
            type="text"
            placeholder="Notice Title"
            value={formData.title}
            onChange={(e) =>
              setFormData({
                ...formData,
                title: e.target.value,
              })
            }
            className="border p-3 rounded-xl"
          />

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
          />

          <textarea
            rows="4"
            placeholder="Notice Description"
            value={formData.description}
            onChange={(e) =>
              setFormData({
                ...formData,
                description: e.target.value,
              })
            }
            className="border p-3 rounded-xl md:col-span-2"
          />

        </div>

        <button
          onClick={addNotice}
          className="mt-5 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl flex items-center gap-2"
        >
          <FiPlus />
          Publish Notice
        </button>

      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-2xl shadow">
        <div className="flex items-center gap-3">
          <FiSearch />

          <input
            type="text"
            placeholder="Search Notice..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
            className="w-full outline-none"
          />
        </div>
      </div>

      {/* Notice List */}
      <div className="bg-white rounded-2xl shadow p-6">

        <h2 className="text-xl font-bold mb-5">
          All Notices
        </h2>

        {filteredNotices.length > 0 ? (
          <div className="space-y-4">

            {filteredNotices.map((notice) => (

              <div
                key={notice.id}
                className="border rounded-2xl p-5 hover:shadow-md transition"
              >

                <div className="flex justify-between items-start">

                  <div>

                    <div className="flex items-center gap-2 mb-2">
                      <FiBell className="text-blue-600" />

                      <h3 className="text-lg font-bold">
                        {notice.title}
                      </h3>
                    </div>

                    <p className="text-gray-600">
                      {notice.description}
                    </p>

                    <p className="text-sm text-gray-400 mt-3">
                      Published: {notice.date}
                    </p>

                  </div>

                  <button
                    onClick={() =>
                      deleteNotice(notice.id)
                    }
                    className="bg-red-500 text-white p-2 rounded-lg"
                  >
                    <FiTrash2 />
                  </button>

                </div>

              </div>

            ))}

          </div>
        ) : (

          <div className="py-16 text-center">

            <FiFileText className="mx-auto text-6xl text-gray-300 mb-4" />

            <h2 className="text-xl font-semibold">
              No Notices Found
            </h2>

            <p className="text-gray-500">
              Publish your first notice.
            </p>

          </div>

        )}

      </div>

    </div>
  );
}

export default Notices;