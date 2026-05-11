import bcrypt from "bcryptjs";
import User from "../models/User.js";
import generateOTP from "../utils/generateOTP.js";
import sendEmail from "../utils/sendEmail.js";
import generateToken from "../utils/generateToken.js";

export const signup = async (req, res) => {
  const { firstName, middleName, lastName, email, password, confirmPassword, role } = req.body;

  if (password !== confirmPassword) {
    return res.status(400).json({ message: "Passwords do not match" });
  }

  const userExists = await User.findOne({ email });
  if (userExists) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({ firstName, middleName, lastName, email, password: hashedPassword, confirmPassword, role });

  res.status(201).json({
    message: "User registered successfully",
    token: generateToken(user._id),
  });
};

export const signin = async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  res.json({
    message: "Login successful",
    token: generateToken(user._id),
    role: user.role
  });
};

export const forgotPassword = async (req, res) => {
  const { email } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  const otp = generateOTP();

  user.otp = otp;
  user.otpExpire = Date.now() + 10 * 60 * 1000;
  await user.save();

  await sendEmail(
    email,
    "Password Reset OTP",
    `Your OTP for password reset is ${otp}`
  );

  res.json({
    message: "OTP sent to your email",
  });
};

export const getMyProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    res.json({
      success: true,
      user
    })

  } catch (error) {
    res.status(500).json({ message: "Server Error" })
  }
}

export const updateMyProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);

    user.firstName = req.body.firstName || user.firstName;
    user.middleName = req.body.middleName || user.middleName;
    user.lastName = req.body.lastName || user.lastName;
    user.email = req.body.email || user.email;
    user.bio = req.body.bio || user.bio;
    user.phone = req.body.phone || user.phone;

    if (req.file) {
      user.profileImage = req.file.filename;
    }

    await user.save();

    res.json({
      success: true,
      message: "Profile Updated Successfully"
    });
  } catch (error) {
    res.status(500).json({ message: "Update Failed" })
  }
}
export const getAllUser = async (req, res, next) => {
  try {
    const users = await User.find().select(""); 

    res.status(200).json({
      success: true,
      count: users.length,
      users
    });

  } catch (error) {
    next(error);
  }
};