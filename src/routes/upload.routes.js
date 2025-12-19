const router = require("express").Router();
const multer = require("multer");
const supabase = require("../config/supabaseClient");

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.get("/test", (req, res) => {
  console.log("Test route called");
  res.json({ message: "Upload routes working" });
});

router.post(
  "/image",
  upload.single("image"),
  async (req, res) => {
    console.log("Upload route called");
    console.log("File received:", req.file ? "yes" : "no");
    try {
      const file = req.file;

      if (!file) {
        console.log("No file uploaded");
        return res.status(400).json({ message: "No file uploaded" });
      }

      console.log("File details:", file.originalname, file.mimetype, file.size);
      const fileExt = file.originalname.split(".").pop();
      const fileName = Date.now() + "-" + Math.random().toString(36).substring(2) + "." + fileExt;
      const filePath = "projects/" + fileName;

      const { error } = await supabase.storage
        .from("project-images")
        .upload(filePath, file.buffer, {
          contentType: file.mimetype
        });

      if (error) {
        console.log("Supabase upload error:", error);
        return res.status(400).json({ error: error.message });
      }

      const { data } = supabase.storage
        .from("project-images")
        .getPublicUrl(filePath);

      console.log("Upload successful, URL:", data.publicUrl);
      res.json({
        message: "Image uploaded successfully",
        image_url: data.publicUrl
      });
    } catch (err) {
      console.log("Upload error:", err);
      res.status(500).json({ error: err.message });
    }
  }
);

module.exports = router;
