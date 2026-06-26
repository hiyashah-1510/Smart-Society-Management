const Notice = require(
  "../models/Notice"
);

const createNotification =
  require(
    "../utils/createNotification"
  );

// Create Notice
exports.createNotice =
  async (req, res) => {
    try {
      const notice =
        await Notice.create(
          req.body
        );


      await createNotification(
        notice.title,
        notice.description,
        "Announcement",
        "All"
      );

      res.status(201).json({
        success: true,
        notice,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }


  };

// Get All Notices
exports.getNotices =
  async (req, res) => {
    try {
      const notices =
        await Notice.find().sort({
          createdAt: -1,
        });


      res.status(200).json({
        success: true,
        notices,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }


  };

// Get Single Notice
exports.getNotice =
  async (req, res) => {
    try {
      const notice =
        await Notice.findById(
          req.params.id
        );


      res.status(200).json({
        success: true,
        notice,
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }


  };

// Delete Notice
exports.deleteNotice =
  async (req, res) => {
    try {
      await Notice.findByIdAndDelete(
        req.params.id
      );


      res.status(200).json({
        success: true,
        message:
          "Notice Deleted",
      });
    } catch (err) {
      res.status(500).json({
        success: false,
        message:
          err.message,
      });
    }


  };
