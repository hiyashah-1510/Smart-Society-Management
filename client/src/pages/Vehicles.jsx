import { useState } from "react";

import {
  FiPlus,
  FiTruck,
  FiX,
} from "react-icons/fi";

import StatCard from "../components/StatCard";
import VehicleCard from "../components/VehicleCard";

function Vehicles() {
  const [vehicles, setVehicles] =
    useState(
      JSON.parse(
        localStorage.getItem(
          "vehicles"
        )
      ) || []
    );

  const [showModal, setShowModal] =
    useState(false);

  const [formData, setFormData] =
    useState({
      image: "",
      number: "",
      type: "Car",
      brand: "",
      model: "",
      parking: "",
    });

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const reader =
      new FileReader();

    reader.onloadend = () => {
      setFormData({
        ...formData,
        image: reader.result,
      });
    };

    reader.readAsDataURL(file);
  };

  const addVehicle = () => {
    const updated = [
      ...vehicles,
      {
        id: Date.now(),
        ...formData,
      },
    ];

    setVehicles(updated);

    localStorage.setItem(
      "vehicles",
      JSON.stringify(updated)
    );

    setShowModal(false);

    setFormData({
      image: "",
      number: "",
      type: "Car",
      brand: "",
      model: "",
      parking: "",
    });
  };

  const deleteVehicle = (id) => {
    const updated =
      vehicles.filter(
        (vehicle) =>
          vehicle.id !== id
      );

    setVehicles(updated);

    localStorage.setItem(
      "vehicles",
      JSON.stringify(updated)
    );
  };

  const cars =
    vehicles.filter(
      (v) => v.type === "Car"
    ).length;

  const bikes =
    vehicles.filter(
      (v) => v.type === "Bike"
    ).length;

  return (
    <div className="p-6 space-y-8">

      <div className="flex justify-between items-center">

        <div>
          <h1 className="text-3xl font-bold">
            Vehicle Management
          </h1>

          <p className="text-gray-500">
            Manage registered vehicles
          </p>
        </div>

        <button
          onClick={() =>
            setShowModal(true)
          }
          className="bg-blue-600 text-white px-6 py-3 rounded-xl flex items-center gap-2"
        >
          <FiPlus />
          Add Vehicle
        </button>

      </div>

      <div className="grid md:grid-cols-3 gap-6">

        <StatCard
          title="Total Vehicles"
          value={vehicles.length}
          icon={<FiTruck />}
          color="blue"
        />

        <StatCard
          title="Cars"
          value={cars}
          icon={<FiTruck />}
          color="green"
        />

        <StatCard
          title="Bikes"
          value={bikes}
          icon={<FiTruck />}
          color="purple"
        />

      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

        {vehicles.map(
          (vehicle) => (
            <VehicleCard
              key={vehicle.id}
              vehicle={vehicle}
              onDelete={
                deleteVehicle
              }
            />
          )
        )}

      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">

          <div className="bg-white w-full max-w-xl rounded-3xl p-6">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold">
                Add Vehicle
              </h2>

              <button
                onClick={() =>
                  setShowModal(false)
                }
              >
                <FiX size={24} />
              </button>

            </div>

            <div className="space-y-4">

              <input
                type="file"
                onChange={
                  handleImage
                }
                className="w-full border p-3 rounded-xl"
              />

              <input
                type="text"
                placeholder="Vehicle Number"
                value={
                  formData.number
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    number:
                      e.target.value,
                  })
                }
                className="w-full border p-3 rounded-xl"
              />

              <select
                value={formData.type}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    type: e.target.value,
                  })
                }
                className="w-full border p-3 rounded-xl"
              >
                <option>
                  Car
                </option>

                <option>
                  Bike
                </option>
              </select>

              <input
                type="text"
                placeholder="Brand"
                value={
                  formData.brand
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    brand:
                      e.target.value,
                  })
                }
                className="w-full border p-3 rounded-xl"
              />

              <input
                type="text"
                placeholder="Model"
                value={
                  formData.model
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    model:
                      e.target.value,
                  })
                }
                className="w-full border p-3 rounded-xl"
              />

              <input
                type="text"
                placeholder="Parking Slot"
                value={
                  formData.parking
                }
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    parking:
                      e.target.value,
                  })
                }
                className="w-full border p-3 rounded-xl"
              />

              <button
                onClick={
                  addVehicle
                }
                className="w-full bg-blue-600 text-white py-3 rounded-xl"
              >
                Save Vehicle
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}

export default Vehicles;