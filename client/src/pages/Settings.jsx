import { useState } from "react";
import {
  FiSettings,
  FiSave,
  FiUser,
  FiMail,
  FiPhone,
  FiLock,
} from "react-icons/fi";

function Settings() {
  const [settings, setSettings] = useState(
    JSON.parse(localStorage.getItem("societySettings")) || {
      societyName: "Smart Society",
      email: "admin@society.com",
      phone: "9876543210",
      address: "Surat, Gujarat",
      maintenanceCharge: 2500,
    }
  );

  const handleChange = (e) => {
    setSettings({
      ...settings,
      [e.target.name]: e.target.value,
    });
  };

  const saveSettings = () => {
    localStorage.setItem(
      "societySettings",
      JSON.stringify(settings)
    );

    alert("Settings Saved Successfully");
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Settings
        </h1>

        <p className="text-gray-500">
          Manage society configuration and admin settings
        </p>
      </div>

      {/* Settings Form */}
      <div className="bg-white rounded-2xl shadow-sm p-6">

        <div className="flex items-center gap-3 mb-6">
          <FiSettings size={24} />
          <h2 className="text-xl font-bold">
            Society Settings
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">

          <div>
            <label className="block mb-2 font-medium">
              Society Name
            </label>

            <div className="relative">
              <FiUser className="absolute left-3 top-4 text-gray-400" />

              <input
                type="text"
                name="societyName"
                value={settings.societyName}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Email Address
            </label>

            <div className="relative">
              <FiMail className="absolute left-3 top-4 text-gray-400" />

              <input
                type="email"
                name="email"
                value={settings.email}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Contact Number
            </label>

            <div className="relative">
              <FiPhone className="absolute left-3 top-4 text-gray-400" />

              <input
                type="text"
                name="phone"
                value={settings.phone}
                onChange={handleChange}
                className="w-full border rounded-xl p-3 pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium">
              Monthly Maintenance Charge
            </label>

            <input
              type="number"
              name="maintenanceCharge"
              value={settings.maintenanceCharge}
              onChange={handleChange}
              className="w-full border rounded-xl p-3"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block mb-2 font-medium">
              Society Address
            </label>

            <textarea
              rows="4"
              name="address"
              value={settings.address}
              onChange={handleChange}
              className="w-full border rounded-xl p-3"
            />
          </div>

        </div>

        <button
          onClick={saveSettings}
          className="mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl flex items-center gap-2"
        >
          <FiSave />
          Save Settings
        </button>

      </div>

      {/* Security */}
      <div className="bg-white rounded-2xl shadow-sm p-6">

        <div className="flex items-center gap-3 mb-4">
          <FiLock size={22} />

          <h2 className="text-xl font-bold">
            Security Settings
          </h2>
        </div>

        <div className="space-y-4">

          <div className="flex justify-between items-center border p-4 rounded-xl">
            <div>
              <h3 className="font-semibold">
                Change Password
              </h3>

              <p className="text-gray-500 text-sm">
                Update admin password
              </p>
            </div>

            <button className="bg-slate-900 text-white px-4 py-2 rounded-lg">
              Update
            </button>
          </div>

          <div className="flex justify-between items-center border p-4 rounded-xl">
            <div>
              <h3 className="font-semibold">
                Two Factor Authentication
              </h3>

              <p className="text-gray-500 text-sm">
                Secure your account
              </p>
            </div>

            <button className="bg-green-600 text-white px-4 py-2 rounded-lg">
              Enable
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}

export default Settings;