const router = require("express").Router();
const authMiddleware = require("../middleware/auth.middleware");

router.get("/dashboard", authMiddleware, (req, res) => {
  res.json({
    message: "Welcome to Admin Dashboard",
    admin: req.admin
  });
});

module.exports = router;
