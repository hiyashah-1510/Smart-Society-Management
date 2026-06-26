import { useState } from "react";
import { FiCamera, FiMail, FiPhone, FiHome } from "react-icons/fi";

function Profile() {
  const user = JSON.parse(localStorage.getItem("user"));

  const [image, setImage] = useState(null);

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    phone: user?.phone || "",
    flatNumber: user?.flatNumber || "A-101",
    role: user?.role || "Resident",
  });

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem(
      "user",
      JSON.stringify({
        ...user,
        ...formData,
      })
    );

    alert("Profile Updated Successfully");
  };

  return (
    <div className="space-y-6">

      {/* Top Card */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-8 text-white shadow-xl">

        <div className="flex flex-col md:flex-row items-center gap-6">

          <div className="relative">

            <img
              src={
                image ||
                `https://ui-avatars.com/api/?name=${formData.name}&background=random`
              }
              alt=""
              className="w-32 h-32 rounded-full border-4 border-white object-cover"
            />

            <label className="absolute bottom-0 right-0 bg-white text-black p-2 rounded-full cursor-pointer">
              <FiCamera />
              <input
                type="file"
                className="hidden"
                onChange={handleImage}
              />
            </label>

          </div>

          <div>
            <h1 className="text-3xl font-bold">
              {formData.name}
            </h1>

            <p className="opacity-90">
              {formData.email}
            </p>

            <span className="inline-block mt-3 px-4 py-1 bg-white/20 rounded-full text-sm">
              {formData.role}
            </span>
          </div>

        </div>

      </div>

      {/* Info Cards */}
      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-5 rounded-2xl shadow">
          <FiMail className="text-blue-600 text-2xl mb-3" />
          <h3 className="font-semibold">
            Email
          </h3>
          <p className="text-gray-500">
            {formData.email}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <FiPhone className="text-green-600 text-2xl mb-3" />
          <h3 className="font-semibold">
            Phone
          </h3>
          <p className="text-gray-500">
            {formData.phone}
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl shadow">
          <FiHome className="text-purple-600 text-2xl mb-3" />
          <h3 className="font-semibold">
            Flat
          </h3>
          <p className="text-gray-500">
            {formData.flatNumber}
          </p>
        </div>

      </div>

      {/* Edit Form */}
      <div className="bg-white rounded-3xl shadow p-8">

        <h2 className="text-2xl font-bold mb-6">
          Edit Profile
        </h2>

        <form
          onSubmit={handleSubmit}
          className="grid md:grid-cols-2 gap-5"
        >

          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="border p-3 rounded-xl"
          />

          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            placeholder="Phone"
            className="border p-3 rounded-xl"
          />

          <input
            type="text"
            name="flatNumber"
            value={formData.flatNumber}
            onChange={handleChange}
            placeholder="Flat Number"
            className="border p-3 rounded-xl"
          />

          <button
            className="md:col-span-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl font-semibold"
          >
            Save Changes
          </button>

        </form>

      </div>

    </div>
  );
}

export default Profile;