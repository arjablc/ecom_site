import userModel from "../models/userModel.js";
import bcrypt from "bcryptjs";
import validator from "validator";
import jwt from "jsonwebtoken";

const createToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_TOKEN);
};

export const userRegister = async (req, res) => {
  console.log(req);
  const { name, email, password } = req.body.signUpData;
  const emailExists = await userModel.findOne({ email });
  if (emailExists) {
    return res
      .status(401)
      .json({ success: false, message: "Email Already Exists" });
  }

  // Validate email
  if (!validator.isEmail(email)) {
    return res
      .status(401)
      .json({ success: false, message: "Please enter a valid email" });
  }

  // Validate password length
  if (password.length < 8) {
    return res.status(401).json({
      success: false,
      message: "The length of password must be greater than 8",
    });
  }

  // Hash the password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const newUser = new userModel({
    name,
    email,
    password: hashedPassword,
  });

  try {
    const data = await newUser.save();
    const token = createToken(data._id);
    res.status(200).json({
      success: true,
      token,
      user: {
        id: data._id,
        name: data.name,
        email: data.email,
      },
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

export const userLogin = async (req, res) => {
  const { email, password } = req.body;

  // Find user (using findOne instead of find)
  const isUser = await userModel.findOne({ email });
  if (!isUser) {
    return res
      .status(401)
      .json({ success: false, message: "User doesn't exist" });
  }
  // if (!isUser.isAdmin)
  //   return res.status(403).json({ success: false, message: "Not a admin" });

  // Compare passwords
  const isMatch = await bcrypt.compare(password, isUser.password);
  if (!isMatch) {
    return res
      .status(401)
      .json({ success: false, message: "Please enter valid credentials" });
  }

  // Generate token
  const token = createToken(isUser._id);
  res.status(200).json({
    success: true,
    message: "Login Successful",
    token,
    user: {
      id: isUser._id,
      name: isUser.name,
      email: isUser.email,
    },
  });
};
