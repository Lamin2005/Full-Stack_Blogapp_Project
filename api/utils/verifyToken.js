import Token from "./Token.js";

const verifyToken = (req, res, next) => {
  const {token} = req.cookies; 

  if (!token) {
    console.log("No token found in cookie");
    return res.status(401).json({ msg: "Unauthorized" });
  }

  try {
    const decoded = Token.verify(token);
    console.log("Decoded Token:", decoded);
    req.user = decoded;
    next();
  } catch (error) {
    console.log("Token verify error:", error.message);
    return res.status(403).json({ msg: "Forbidden" });
  }
};

export default verifyToken;