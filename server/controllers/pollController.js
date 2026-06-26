const Poll = require(
  "../models/Poll"
);

// Create Poll
exports.createPoll =
  async (req, res) => {
    try {
      const poll =
        await Poll.create(
          req.body
        );


      res.status(201).json({
        success: true,
        poll,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }


  };

// Get All Polls
exports.getPolls =
  async (req, res) => {
    try {
      const polls =
        await Poll.find().sort({
          createdAt: -1,
        });


      res.status(200).json({
        success: true,
        polls,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }


  };

// Get Single Poll
exports.getPoll =
  async (req, res) => {
    try {
      const poll =
        await Poll.findById(
          req.params.id
        );


      res.status(200).json({
        success: true,
        poll,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }


  };

// Vote Poll
exports.votePoll =
  async (req, res) => {
    try {
      const {
        residentName,
        optionIndex,
      } = req.body;


      const poll =
        await Poll.findById(
          req.params.id
        );

      if (
        poll.votedResidents.includes(
          residentName
        )
      ) {
        return res.status(400).json({
          success: false,
          message:
            "Already voted",
        });
      }

      poll.options[
        optionIndex
      ].votes += 1;

      poll.votedResidents.push(
        residentName
      );

      await poll.save();

      res.status(200).json({
        success: true,
        poll,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }


  };

// Close Poll
exports.closePoll =
  async (req, res) => {
    try {
      const poll =
        await Poll.findByIdAndUpdate(
          req.params.id,
          {
            status:
              "Closed",
          },
          {
            new: true,
          }
        );


      res.status(200).json({
        success: true,
        poll,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }


  };

// Delete Poll
exports.deletePoll =
  async (req, res) => {
    try {
      await Poll.findByIdAndDelete(
        req.params.id
      );


      res.status(200).json({
        success: true,
        message:
          "Poll Deleted",
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }


  };
