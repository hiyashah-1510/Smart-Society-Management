import {
  FiTruck,
  FiEdit,
  FiTrash2,
  FiMapPin,
} from "react-icons/fi";

function VehicleCard({
  vehicle,
  onDelete,
}) {
  return (
    <div className="bg-white rounded-3xl shadow hover:shadow-xl transition p-6">

      <div className="flex justify-center mb-4">

        <img
          src={
            vehicle.image ||
            "https://via.placeholder.com/150"
          }
          alt=""
          className="w-32 h-32 rounded-2xl object-cover"
        />

      </div>

      <div className="text-center">

        <h2 className="font-bold text-xl">
          {vehicle.number}
        </h2>

        <p className="text-gray-500">
          {vehicle.type}
        </p>

      </div>

      <div className="mt-5 space-y-2">

        <p>
          <strong>Brand:</strong>{" "}
          {vehicle.brand}
        </p>

        <p>
          <strong>Model:</strong>{" "}
          {vehicle.model}
        </p>

        <p className="flex items-center gap-2">
          <FiMapPin />
          {vehicle.parking}
        </p>

      </div>

      <div className="grid grid-cols-2 gap-3 mt-5">

        <button className="bg-blue-500 text-white py-2 rounded-xl flex justify-center items-center gap-2">
          <FiEdit />
          Edit
        </button>

        <button
          onClick={() =>
            onDelete(vehicle.id)
          }
          className="bg-red-500 text-white py-2 rounded-xl flex justify-center items-center gap-2"
        >
          <FiTrash2 />
          Delete
        </button>

      </div>

    </div>
  );
}

export default VehicleCard;