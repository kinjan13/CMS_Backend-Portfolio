const router = require("express").Router();
const supabase = require("../config/supabaseClient");

// CREATE project
router.post("/", async (req, res) => {
  try {
    const { title, description, tech_stack, image_url, github_url, live_url } = req.body;
    const { data, error } = await supabase.from("projects").insert([{ title, description, tech_stack, image_url, github_url, live_url }]);

    if (error) return res.status(400).json({ error: error.message });
    res.json({ message: "Project created" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// READ all projects (PUBLIC)
router.get("/", async (req, res) => {
  try {
    const { data, error } = await supabase.from("projects").select("*").order("created_at", { ascending: false });

    if (error) return res.status(400).json({ error: error.message });
    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// UPDATE project
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase.from("projects").update(req.body).eq("id", id);

    if (error) return res.status(400).json({ error: error.message });
    res.json({ message: "Project updated" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

// DELETE project
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const { error } = await supabase.from("projects").delete().eq("id", id);

    if (error) return res.status(400).json({ error: error.message });
    res.json({ message: "Project deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal server error" });
  }
});

module.exports = router;
