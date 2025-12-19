const router = require("express").Router();
const supabase = require("../config/supabaseClient");
const auth = require("../middleware/auth.middleware");

// CREATE
router.post("/", auth, async (req, res) => {
  const { title, content } = req.body;

  const { error } = await supabase.from("blogs").insert([
    { title, content }
  ]);

  if (error) return res.status(400).json(error);
  res.json({ message: "Blog created" });
});

// READ
router.get("/", async (req, res) => {
  const { data, error } = await supabase
    .from("blogs")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return res.status(400).json(error);
  res.json(data);
});

router.delete("/:id", auth, async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("blogs")
    .delete()
    .eq("id", id);

  if (error) return res.status(400).json(error);
  res.json({ message: "Blog deleted" });
});

module.exports = router;
