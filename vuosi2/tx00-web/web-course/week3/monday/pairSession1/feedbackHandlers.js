const feedback = require("./feedbackLib");
const Feedback = require("./feedbackLib");

const getAllFeedbacks = (req, res) => {
    const feedbacks = Feedback.getAll();
    res.json(feedbacks);
};

const createFeedback = (req, res) => {
    const { sender, message, rating } = req.body;
    console.log(sender, message, rating);
    const newFeedback = Feedback.addOne(sender, message, rating);
    console.log(feedback);
    if (newFeedback) {
        res.json(newFeedback);
      } else {
        res.status(500).json({ message: "Failed to create feedback" });
      }
    };

const getFeedbackById = (req, res) => {
    const feedbackId = req.params.feedbackId;
    const feedback = Feedback.findById(feedbackId);
    if (feedback) {
        res.json(feedback);
    } else {
        res.status(404).json({ message: 'Feedback not found' });
    }
    };

const updateFeedback = (req, res) => {
    const feedbackId = req.params.feedbackId;

    const { name, message, raiting } = req.body;

    const updatedFeedback = Feedback.updateOneById(feedbackId, { name, message, raiting });

    if (updatedFeedback) {
        res.json(updatedFeedback);
    } else {
        res.status(404).json({ message: "Feedback not found" });
    }
};

const deleteFeedback = (req, res) => {
    const feedbackId = req.params.feedId;

    const isDeleted = Feedback.deleteOneById(feedbackId);
  
    if (isDeleted) {
      res.json({ message: "Feedback deleted successfully" });
    } else {
      res.status(404).json({ message: "Feedback not found" });
    }
};

module.exports = {
  getAllFeedbacks,
  getFeedbackById,
  createFeedback,
  updateFeedback,
  deleteFeedback,
};
