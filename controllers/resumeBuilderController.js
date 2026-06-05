import User from "../models/User.js";

export const saveResumeBuilder = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    user.resumeBuilder = req.body;

    await user.save();

    res.status(200).json({
      success: true,
      message: "Resume saved successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const getResumeBuilder = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    res.status(200).json({
      resumeBuilder: user.resumeBuilder || {},
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};