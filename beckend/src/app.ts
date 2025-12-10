import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import router from "./routes/router";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "http://localhost:4000",
    credentials: true,
  })
);

app.use(express.json());

app.use("/api/v1", router);

app.get("/", (_req, res) => res.json({ ok: true }));

const PORT = process.env.PORT || 3000;

console.log("🔥 APP LOADED");

console.log("🔥 Loaded key:", process.env.GEMINI_API_KEY ? "YES" : "NO");

router.get("/test", (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});

export default app;
