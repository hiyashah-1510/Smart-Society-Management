const express = require(
  "express"
);

const router =
  express.Router();

const {
  createPoll,
  getPolls,
  getPoll,
  votePoll,
  closePoll,
  deletePoll,
} = require(
  "../controllers/pollController"
);

router.post(
  "/",
  createPoll
);

router.get(
  "/",
  getPolls
);

router.get(
  "/:id",
  getPoll
);

router.put(
  "/vote/:id",
  votePoll
);

router.put(
  "/close/:id",
  closePoll
);

router.delete(
  "/:id",
  deletePoll
);

module.exports = router;