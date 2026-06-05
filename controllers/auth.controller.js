// const User = require("../models/user");
// const Auth = require("../models/auth");
// const User = require("../models/user.model")/s
const Auth = require("../models/auth.model")
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");



exports.register = async (req, res) => {
    const { email, password, name } = req.body;

    try {

        const checkexitingUser = await Auth.findOne({ where: { email } });

        if (checkexitingUser) {
            return res.status(400).json({ message: "User already exists", success: false });

        }

        const hashedPassword = await bcrypt.hash(password, 10);


        const newUser = await Auth.create({ name, email, password: hashedPassword });

        res.status(200).json({
            success: true,
            message: "User registered successfully",
            data: newUser,
        })
    }
    catch (error) {
        console.error("Error during registration:", error);
      res.status(500).json({
      success: false,
      message: error.message,
    });
    }
};







exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await Auth.findOne({
      where: { email },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    const isMatch = await bcrypt.compare(
      password,
      user.password
    );

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      }
    );

    res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};