const express = require("express");

const router = express.Router();

const {
  addVisitor,
  getVisitors,
  approveVisitor,
  rejectVisitor,
  visitorExit,
  deleteVisitor,
} = require("../controllers/visitorController");

router.post("/", addVisitor);

router.get("/", getVisitors);

router.put("/approve/:id", approveVisitor);

router.put("/reject/:id", rejectVisitor);

router.put("/exit/:id", visitorExit);

router.delete("/:id", deleteVisitor);

module.exports = router;