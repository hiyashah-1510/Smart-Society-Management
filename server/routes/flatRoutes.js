const express = require("express");

const router = express.Router();

const {
  addFlat,
  getFlats,
  getFlat,
  updateFlat,
  deleteFlat,
} = require(
  "../controllers/flatController"
);

router.post(
  "/",
  addFlat
);

router.get(
  "/",
  getFlats
);

router.get(
  "/:id",
  getFlat
);

router.put(
  "/:id",
  updateFlat
);

router.delete(
  "/:id",
  deleteFlat
);

module.exports = router;