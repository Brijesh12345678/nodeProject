const express = require("express");
const router = express.Router();

const {
  createUser,
  getUsers,
} = require("../controllers/user.controller");

const {login, register} = require("../controllers/auth.controller")

router.post("/users", createUser);

router.get("/users", getUsers);
router.post("/register", register);
router.post("/login", login);

module.exports = router;