const router = require("express").Router();
const supabase = require("../config/supabaseClient");
const auth = require("../middleware/auth.middleware");

// CREATE
router.post("/", auth, async (req, res) => {
  const { name, level } = req.body;

  const { error } = await supabase.from("skills").insert([{ name, level }]);
  if (error) return res.status(400).json({ error: error.message });

  res.json({ message: "Skill added" });
});

// READ
router.get("/", async (req, res) => {
  const { data, error } = await supabase.from("skills").select("*");
  if (error) return res.status(400).json({ error: error.message });

  res.json(data);
});

// DELETE
router.delete("/:id", auth, async (req, res) => {
  const { error } = await supabase
    .from("skills")
    .delete()
    .eq("id", req.params.id);

  if (error) return res.status(400).json({ error: error.message });
  res.json({ message: "Skill deleted" });
});

module.exports = router;
