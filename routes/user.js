const express = require("express");
const router = express.Router();
const {
  getAllusers,
  getUserById,
  updateUserById,
  deleteUserById,
  createNewUser,
} = require("../controllers/user");

// GET all users
router.route("/").get(getAllusers).post(createNewUser);
// GET, PUT, DELETE user by ID
router
  .route("/:id")
  .get(getUserById)
  .put(updateUserById)
  .delete(deleteUserById);

module.exports = router;
