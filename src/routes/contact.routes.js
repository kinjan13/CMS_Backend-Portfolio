const router = require("express").Router();
const supabase = require("../config/supabaseClient");

router.post("/", async (req, res) => {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields required" });
  }

  const { error } = await supabase.from("messages").insert([
    { name, email, message }
  ]);

  if (error) {
    return res.status(500).json({ message: "Failed to save message" });
  }

  res.json({ message: "Message sent successfully" });
});

module.exports = router;