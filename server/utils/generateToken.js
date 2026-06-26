const jwt = require("jsonwebtoken");

const generateToken = (
  id,
  role
) => {
  return jwt.sign(
    {
      id,
      role,
    },
    "society_secret_key",
    {
      expiresIn: "7d",
    }
  );
};

module.exports = generateToken;