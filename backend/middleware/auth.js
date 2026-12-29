import jwt from "jsonwebtoken";

export function createToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "8h" });
}

export function requireRole(...allowedRoles) {
  return (req, res, next) => {
    try {
      const authorization = req.headers.authorization || "";
      const token = authorization.startsWith("Bearer ")
        ? authorization.slice(7)
        : "";

      if (!token) {
        return res.status(401).json({ success: false, message: "Authentication required" });
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      if (!allowedRoles.includes(decoded.role)) {
        return res.status(403).json({ success: false, message: "Access denied" });
      }

      req.auth = decoded;
      next();
    } catch (error) {
      return res.status(401).json({ success: false, message: "Invalid or expired session" });
    }
  };
}
