const express = require("express");
const router = express.Router();
const User = require("./../models/user.model");
router.get("/", (req, res) => {
  res.render("Home");
});

router.get("/signup", (req, res) => {
  res.render("user/signup", { user: new User() });
});
router.post("/signup",(req,res)=>{})
module.exports = router;
