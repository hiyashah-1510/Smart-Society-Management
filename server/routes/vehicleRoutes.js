const express = require("express");

const router = express.Router();

const {
  addVehicle,
  getVehicles,
  getVehicle,
  updateVehicle,
  deleteVehicle,
} = require(
  "../controllers/vehicleController"
);

router.post(
  "/",
  addVehicle
);

router.get(
  "/",
  getVehicles
);

router.get(
  "/:id",
  getVehicle
);

router.put(
  "/:id",
  updateVehicle
);

router.delete(
  "/:id",
  deleteVehicle
);

module.exports = router;