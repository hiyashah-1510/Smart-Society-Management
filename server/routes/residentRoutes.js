const express = require("express");

const router = express.Router();

const {
  addResident,
  getResidents,
  getResident,
  updateResident,
  deleteResident,
} = require(
  "../controllers/residentController"
);

router.post(
  "/",
  addResident
);

router.get(
  "/",
  getResidents
);

router.get(
  "/:id",
  getResident
);

router.put(
  "/:id",
  updateResident
);

router.delete(
  "/:id",
  deleteResident
);

module.exports = router;