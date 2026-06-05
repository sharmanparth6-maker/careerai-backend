import Job from "../models/Job.js"

export const createJob = async (req, res) => {

  try {

    const {
      company,
      role,
      location,
      salary,
      type,
      description,
    } = req.body

    const job = await Job.create({
      company,
      role,
      location,
      salary,
      type,
      description,
    })

    res.status(201).json(job)

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: "Server Error"
    })

  }

}

export const getJobs = async (req, res) => {

  try {

    const jobs = await Job.find().sort({
      createdAt: -1
    })

    res.status(200).json(jobs)

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: "Server Error"
    })

  }

}