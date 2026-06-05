import SavedJob from "../models/SavedJob.js"



// SAVE JOB
export const saveJob = async (req, res) => {

  try {

    const { jobId } = req.body

    // CHECK EXISTING SAVE
    const existingSave =
      await SavedJob.findOne({

        user: req.user.id,
        job: jobId,

      })

    if (existingSave) {

      return res.status(400).json({
        message: "Job Already Saved"
      })

    }

    // CREATE SAVE
    const savedJob =
      await SavedJob.create({

        user: req.user.id,
        job: jobId,

      })

    res.status(201).json(savedJob)

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: "Server Error"
    })

  }

}




// GET SAVED JOBS
export const getSavedJobs =
  async (req, res) => {

    try {

      const savedJobs =
        await SavedJob.find({

          user: req.user.id

        })

        .populate("job")

        .sort({
          createdAt: -1
        })

      res.status(200).json(savedJobs)

    } catch (error) {

      console.log(error)

      res.status(500).json({
        message: "Server Error"
      })

    }

}