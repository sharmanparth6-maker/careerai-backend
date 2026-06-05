import mongoose from "mongoose"

const userSchema = new mongoose.Schema(
  {

    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    profilePhoto: {
      type: String,
      default: "",
    },
    resume: {
  type: String,
},
analysis: {
  atsScore: {
    type: Number,
    default: 0,
  },

  strengths: {
    type: [String],
    default: [],
  },

  weaknesses: {
    type: [String],
    default: [],
  },

  missingSkills: {
    type: [String],
    default: [],
  },

  improvements: {
    type: [String],
    default: [],
  },
},
resumeBuilder: {
  personalInfo: {
    fullName: {
      type: String,
      default: "",
    },

    email: {
      type: String,
      default: "",
    },

    phone: {
      type: String,
      default: "",
    },

    location: {
      type: String,
      default: "",
    },

    linkedin: {
      type: String,
      default: "",
    },

    github: {
      type: String,
      default: "",
    },
  },

  education: {
    type: Array,
    default: [],
  },

  skills: {
    type: Array,
    default: [],
  },

  projects: {
    type: Array,
    default: [],
  },

  experience: {
    type: Array,
    default: [],
  },
},

  },
  {
    timestamps: true,
  }
)

const User = mongoose.model("User", userSchema)

export default User