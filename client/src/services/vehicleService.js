export const getVehicles = () => {
  return (
    JSON.parse(
      localStorage.getItem("vehicles")
    ) || []
  );
};

export const saveVehicles = (
  vehicles
) => {
  localStorage.setItem(
    "vehicles",
    JSON.stringify(vehicles)
  );
};