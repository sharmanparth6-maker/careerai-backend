import Application from "../models/Application.js"

export const applyJob = async (req, res) => {

  try {

    const { jobId } = req.body

    // CHECK EXISTING APPLICATION
    const existingApplication =
      await Application.findOne({
        user: req.user.id,
        job: jobId,
      })

    if (existingApplication) {
      return res.status(400).json({
        message: "Already Applied"
      })
    }

    // CREATE APPLICATION
    const application =
      await Application.create({

        user: req.user.id,
        job: jobId,

      })

    res.status(201).json(application)

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: "Server Error"
    })

  }

}
export const getMyApplications = async (req, res) => {

  try {

    const applications =
      await Application.find({

        user: req.user.id

      })

      .populate("job")

      .sort({
        createdAt: -1
      })

    res.status(200).json(applications)

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: "Server Error"
    })

  }

}