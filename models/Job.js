import mongoose from "mongoose"

const jobSchema = new mongoose.Schema(

  {

    company: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      required: true,
    },

    location: {
      type: String,
      required: true,
    },

    salary: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      required: true,
    },

    description: {
      type: String,
      required: true,
    },

  },

  {
    timestamps: true,
  }

)

const Job = mongoose.model("Job", jobSchema)

export default Job