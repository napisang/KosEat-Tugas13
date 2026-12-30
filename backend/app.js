import express from "express";
import { rateLimit } from "express-rate-limit";
import { randomBytes } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { groq, normalize, skema, input } from "./ai.js";

export function buatApp({
  provider = groq,
  database = "backend/koseat.sqlite",
  password = process.env.APP_PASSWORD,
  simulasi = false,
} = {}) {
  const app = express();
  const db = new DatabaseSync(database);
  db.exec(
    "CREATE TABLE IF NOT EXISTS pencarian (id INTEGER PRIMARY KEY, menu TEXT, lokasi TEXT, budget INTEGER)",
  );
  const sesi = new Map();
  app.use(express.static("dist"));
  app.use("/api", (req, res, next) => {
    res.set("Cache-Control", "no-store");
    if (req.get("origin") && req.get("origin") !== "http://" + req.get("host"))
      return res.sendStatus(403);
    if (req.method === "POST" && !req.is("application/json"))
      return res.sendStatus(415);
    next();
  });
  app.use(express.json({ limit: "4kb" }));
  function batas(limit) {
    return rateLimit({
      windowMs: 60000,
      limit,
      message: { error: "Terlalu banyak percobaan. Tunggu satu menit." },
    });
  }
  app.post("/api/login", batas(8), (req, res) => {
    if (!password || password.length < 10)
      return res
        .status(503)
        .json({ error: "Jalankan npm run setup dan periksa APP_PASSWORD." });
    if (req.body?.password !== password)
      return res.status(401).json({ error: "Kata sandi salah." });
    const id = randomBytes(32).toString("hex");
    sesi.set(id, Date.now() + 3600000);
    res.cookie("kos", id, {
      httpOnly: true,
      sameSite: "strict",
      maxAge: 3600000,
    });
    res.json({ simulasi });
  });
  // Semua endpoint di bawah ini memerlukan sesi yang masih aktif.
  app.use("/api", (req, res, next) => {
    const id = req.headers.cookie?.match(/(?:^|; *)kos=([a-f0-9]{64})/)?.[1];
    if (!(sesi.get(id) > Date.now())) {
      sesi.delete(id);
      return res.status(401).json({ error: "Silakan masuk kembali." });
    }
    req.sesi = id;
    next();
  });
  app.post("/api/logout", (req, res) => {
    sesi.delete(req.sesi);
    res.clearCookie("kos");
    res.json({ ok: true });
  });
  app.post("/api/ai/draf", batas(10), async (req, res) => {
    const cek = input.safeParse(req.body);
    if (!cek.success)
      return res.status(400).json({ error: "Masukkan 3–300 karakter." });
    if (!simulasi && !process.env.GROQ_API_KEY?.trim())
      return res
        .status(503)
        .json({
          error:
            "Kunci API Groq belum diisi. Periksa backend/.env lalu jalankan ulang server. Pencarian manual tetap tersedia.",
        });
    try {
      const jawaban = await provider(cek.data.teks);
      res.json(normalize(jawaban));
    } catch (err) {
      let pesan = "Layanan AI belum merespons. Coba lagi nanti.";
      if (["401", "403"].includes(err.message))
        pesan = "Akses Groq ditolak. Periksa API key di backend.";
      if (err.message === "429")
        pesan = "Kuota Groq sementara habis. Coba lagi nanti.";
      res.status(502).json({ error: pesan });
    }
  });
  app.post("/api/simpan", (req, res) => {
    const cek = skema.safeParse(req.body);
    if (!cek.success)
      return res
        .status(400)
        .json({
          error: "Periksa menu, lokasi, dan anggaran Rp1.000–Rp500.000.",
        });
    const { menu, lokasi, budget } = cek.data;
    db.prepare("INSERT INTO pencarian(menu,lokasi,budget) VALUES(?,?,?)").run(
      menu,
      lokasi,
      budget,
    );
    res.status(201).json(cek.data);
  });
  app.get("/api/terakhir", (req, res) => {
    res.json({
      terakhir:
        db
          .prepare(
            "SELECT menu,lokasi,budget FROM pencarian ORDER BY id DESC LIMIT 1",
          )
          .get() || null,
    });
  });
  app.use((err, req, res, next) =>
    res
      .status(err.status || 500)
      .json({ error: "Permintaan tidak dapat diproses." }),
  );
  return app;
}
export function mulai(opsi) {
  process.loadEnvFile("backend/.env");
  buatApp(opsi).listen(3000, "127.0.0.1", () =>
    console.log("KosEat: http://127.0.0.1:3000"),
  );
}
