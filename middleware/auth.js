const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.header("Authorization");
  if (!authHeader) return res.status(401).json({ message: "No token provided" });


  const token = authHeader.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(
      token,
      "4fcd01fa7719d217d25ad62e225c79bcb015c6454266273ae6e63fe3c30cd11f"
    );
    req.userId = decoded.userId; 
    next();
  } catch (err) {
    res.status(401).json({ message: "Invalid token" });
  }
};
