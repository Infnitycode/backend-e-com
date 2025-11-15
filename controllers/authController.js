const userModel = require("../models/user-model");
const bcrypt = require("bcrypt");
const { generateToken } = require("../utils/generateToken");

// Register User
module.exports.registerUser = async function (req, res) {
  try {
    let { email, password, fullname } = req.body;

    // Check if user already exists
    let user = await userModel.findOne({ email: email });
    if (user) return res.status(401).send("You already have an account, please login");

    // Generate salt + hash password
    bcrypt.genSalt(10, function (err, salt) {
      if (err) return res.send(err.message);

      bcrypt.hash(password, salt, async function (err, hash) {
        if (err) return res.send(err.message);

        // Create user
        let newUser = await userModel.create({
          email,
          password: hash,
          fullname,
        });

        // Generate token
        let token = generateToken(newUser);
        res.cookie("token", token);
        res.send("User created successfully");
      });
    });
  } catch (err) {
    console.log(err);
    res.status(500).send("Server error");
  }
};

// Login User
module.exports.loginUser = async function (req, res) {
  try {
    let { email, password } = req.body;

    let user = await userModel.findOne({ email: email });
    if (!user) return res.send("Email or password incorrect");

    // Compare password
    bcrypt.compare(password, user.password, function (err, result) {
      if (err) return res.send(err.message);

      if (result) {
        let token = generateToken(user);
        res.cookie("token", token);
res.redirect("/shop");
      } else {
        res.send("Email or password incorrect");
      }
    });
  } catch (err) {
    console.log(err);
    res.status(500).send("Server error");
  }
};
module.exports.logout = function(req,res){
    res.clearCookie("token");
    res.redirect("/")
}