const express = require(
  "express"
);

const router =
  express.Router();

const {
  createNotice,
  getNotices,
  getNotice,
  deleteNotice,
} = require(
  "../controllers/noticeController"
);

router.post(
  "/",
  createNotice
);

router.get(
  "/",
  getNotices
);

router.get(
  "/:id",
  getNotice
);

router.delete(
  "/:id",
  deleteNotice
);

module.exports = router;
