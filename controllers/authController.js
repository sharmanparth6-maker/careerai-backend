import User from "../models/User.js"
import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"

export const signup = async (req, res) => {

  try {

    const { name, email, password } = req.body

    // CHECK USER EXISTS
    const existingUser = await User.findOne({ email })

    if (existingUser) {
      return res.status(400).json({
        message: "User already exists"
      })
    }

    // HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10)

    // CREATE USER
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    })

    // GENERATE TOKEN
    const token = jwt.sign(
      {
        id: user._id
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    )

    res.status(201).json({
      success: true,
      token,
      user,
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: "Server Error"
    })

  }

}
// login
export const login = async (req, res) => {

  try {

    const { email, password } = req.body

    // CHECK USER
    const user = await User.findOne({ email })

    if (!user) {
      return res.status(400).json({
        message: "Invalid Credentials"
      })
    }

    // CHECK PASSWORD
    const isMatch = await bcrypt.compare(
      password,
      user.password
    )

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid Credentials"
      })
    }

    // GENERATE TOKEN
    const token = jwt.sign(
      {
        id: user._id
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    )

    res.status(200).json({
      success: true,
      token,
      user,
    })

  } catch (error) {

    console.log(error)

    res.status(500).json({
      message: "Server Error"
    })

  }

}
export const getMe = async (req, res) => {

  try {

    const user = await User.findById(
      req.user.id
    ).select("-password")

    res.status(200).json(user)

  } catch (error) {

    res.status(500).json({
      message: "Server Error"
    })

  }

}