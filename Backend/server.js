import express from "express";
import cors from "cors";
import mongoose from "mongoose";

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect MongoDB (no extra options needed)
mongoose
  .connect("mongodb://127.0.0.1:27017/urlshortener")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error(err));

// Schema
const urlSchema = new mongoose.Schema({
  longUrl: String,
  shortCode: String,
  shortUrl: String,
  clicks: { type: Number, default: 0 },
  date: { type: Date, default: Date.now },
});

const Url = mongoose.model("Url", urlSchema);

// API routes
app.post("/api/shorten", async (req, res) => {
  const { longUrl } = req.body;
  const shortCode = Math.random().toString(36).substring(2, 8);
  const shortUrl = `http://localhost:5000/${shortCode}`;

  const newUrl = new Url({ longUrl, shortCode, shortUrl });
  await newUrl.save();
  res.json({ shortUrl });
});

app.get("/:code", async (req, res) => {
  const url = await Url.findOne({ shortCode: req.params.code });
  if (!url) return res.status(404).send("Not found");

  url.clicks += 1;
  await url.save();
  res.redirect(url.longUrl);
});

app.get("/api/urls", async (req, res) => {
  const urls = await Url.find();
  res.json(urls);
});

// Start
app.listen(5000, () => console.log("🚀 Server running on port 5000"));
