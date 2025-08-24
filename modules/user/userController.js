import { userModel } from "../../db/models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { sendMail } from "../../utils/sendEmail.js";

// Get All Users (Admin only)
export const getUsers = async (req, res) => {
  const users = await userModel.find();
  res.json({ message: "all users", users });
};

// Get Single User
export const getUser = async (req, res) => {
  const user = await userModel.findById(req.params.id);
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json(user);
};

// Update User
export const updateUser = async (req, res) => {
  let { id } = req.params;
  const updatedUser = await userModel.findByIdAndUpdate(
    id,
    { ...req.body },
    { new: true }
  );
  res.json({ message: "updated successfully", updatedUser });
};

// Delete User
export const deleteUser = async (req, res) => {
  let { id } = req.params;
  const deletedUser = await userModel.findByIdAndDelete(id);

  res.json({ message: "deleted successfully", deletedUser });
};

// Create User (Register)
export const createUser = async (req, res) => {
  req.body.password = bcrypt.hashSync(req.body.password, 8);
  // const addedUser = await userModel.insertOne(req.body);
  const addedUser = await userModel.insertOne(req.body);
  sendMail(req.body.email);
  addedUser.password = undefined;
  res.json({ message: "User created", user: addedUser });
};

export const loginUser = async (req, res) => {
  const exist = await userModel.findOne({ email: req.body.email });
  if (!exist)
    return res.status(400).json({ error: "Invalid email or password" });
  const matched = bcrypt.compareSync(req.body.password, exist.password);
  if (!matched)
    return res.status(400).json({ error: "Invalid email or password" });
  const token = jwt.sign({ _id: exist._id, role: exist.role }, "sabry");
  if (exist.isVerified === false)
    return res.json({ message: "Please Confirm Your Email" });
  res.json({ message: `welcome ${exist.name} `, token });
};

export const verifyAccount = async (req, res) => {
  let { email } = req.params;

  jwt.verify(email, "sabry", async (err, decoded) => {
    if (err) return res.json({ message: "invalid token", err });
    await userModel.findOneAndUpdate(
      { email: decoded.email },
      { isVerified: true }
    );
    res.json({ message: "confirmed successfully" });
  });
};
