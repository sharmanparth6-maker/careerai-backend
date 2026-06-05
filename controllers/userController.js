import User from "../models/User.js"



export const uploadResume =
  async (req, res) => {

    try {

      const user =
        await User.findById(req.user.id)

      if (!user) {

        return res.status(404).json({
          message: "User Not Found"
        })

      }

      // SAVE CLOUDINARY URL
      user.resume = req.file.path

      await user.save()

      res.status(200).json({

        message:
          "Resume Uploaded Successfully",

        resume:
          user.resume,

      })

    } catch (error) {

      console.log(error)

      res.status(500).json({
        message: "Server Error"
      })

    }

}