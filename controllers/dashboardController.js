import Application
from "../models/Application.js"

import SavedJob
from "../models/SavedJob.js"

import User
from "../models/User.js"



export const getDashboardOverview =
  async (req, res) => {

    try {

      const userId =
        req.user.id

      // APPLIED JOBS COUNT
      const appliedJobs =

        await Application.countDocuments({

          user: userId,

        })

      // SAVED JOBS COUNT
      const savedJobs =

        await SavedJob.countDocuments({

          user: userId,

        })

      // USER DATA
      const user =
        await User.findById(userId)

      // ATS SCORE
      let atsScore = 0

      if (

        user?.analysis?.atsScore

      ) {

        atsScore =
          user.analysis.atsScore

      }

      // RECENT APPLICATIONS
      const recentApplications =

        await Application.find({

          user: userId,

        })

        .populate({

  path: "job",

  model: "Job",

})

        .sort({ createdAt: -1 })

        .limit(5)

      // SAVED JOBS PREVIEW
      const savedJobsPreview =

        await SavedJob.find({

          user: userId,

        })

        .populate({

  path: "job",

  model: "Job",

})

        .sort({ createdAt: -1 })

        .limit(3)

      // RECENT ACTIVITY
const recentActivity = []



recentApplications.forEach((app) => {

  recentActivity.push({

    type: "application",

    text:
      `Applied for a job`,

    createdAt:
      app.createdAt,

  })
   

})



savedJobsPreview.forEach((saved) => {

  recentActivity.push({

    type: "saved",

    text:
      `Saved a job`,

    createdAt:
      saved.createdAt,

  })

})
      





      // SORT ACTIVITIES
      recentActivity.sort(

        (a, b) =>

          new Date(b.createdAt)

          -

          new Date(a.createdAt)

      )
      const latestActivity =

  recentActivity.slice(0, 5)

      // FINAL RESPONSE
      res.status(200).json({

        appliedJobs,

        savedJobs,

        atsScore,

        recentApplications,

        savedJobsPreview,

        recentActivity:latestActivity,

      })

    } catch (error) {

      console.log(error)

      res.status(500).json({

        message:
          "Server Error",

      })

    }

}