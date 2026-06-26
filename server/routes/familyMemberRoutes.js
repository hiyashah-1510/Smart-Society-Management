const express = require("express");

const router = express.Router();

const {
  addFamilyMember,
  getFamilyMembers,
  deleteFamilyMember,
} = require(
  "../controllers/familyMemberController"
);

router.post(
  "/",
  addFamilyMember
);

router.get(
  "/",
  getFamilyMembers
);

router.delete(
  "/:id",
  deleteFamilyMember
);

module.exports = router;