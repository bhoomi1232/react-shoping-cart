const User = require("../models/User");
const Admin = require("../models/Admin");

const login = async (req, res) => {

  const { email, password } = req.body;

  try {

    // check admin first
    const admin = await Admin.findOne({ email, password });

    if (admin) {
      return res.json({ role: "admin", user: admin });
    }

    // check user
    const user = await User.findOne({ email, password });

    if (user) {
      return res.json({ role: "user", user: user });
    }

    res.status(401).json({ message: "Invalid credentials" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { login };