export const buyerOnly = (req, res, next) => {
  if (req.user.role !== "buyer") {
    return res.status(403).json({ message: "Access denied" });
  }
  next();
};
