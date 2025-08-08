const User = require("../models/user");

const getAllusers = async (req, res) => {
  const allUsers = await User.find({});
  return res.json(allUsers);
};

const getUserById = async (req, res) => {
  const id = Number(req.params.id);
  const user = await User.findOne({ id });
  if (!user) return res.status(404).json({ error: "User not found" });
  return res.json(user);
};

const updateUserById = async (req, res) => {
  const id = Number(req.params.id);
  const updated = await User.updateOne({ id }, { $set: req.body });
  return res.json({ status: "updated", updated });
};

const deleteUserById = async (req, res) => {
  const id = req.params.id;
  try {
    const deleted = await User.findByIdAndDelete(id);
    if (!deleted) return res.status(404).json({ error: "User not found" });
    return res.json({ status: "deleted", deleted });
  } catch (error) {
    return res
      .status(400)
      .json({ error: "Invalid ID format", details: error.message });
  }
};

const createNewUser = async (req, res) => {
  const body = req.body;
  const userCount = await User.countDocuments({});
  const newUser = await User.create({ ...body, id: userCount + 1 });
  return res.status(201).json({ status: "success", id: newUser.id });
};

module.exports = {
  getAllusers,
  getUserById,
  updateUserById,
  deleteUserById,
  createNewUser,
};
