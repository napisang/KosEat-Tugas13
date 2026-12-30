import fs from "node:fs";
import { randomBytes } from "node:crypto";
const contoh = fs.readFileSync("backend/.env.example", "utf8");
if (fs.existsSync("backend/.env"))
  console.log("backend/.env sudah ada. Konfigurasi lama tetap digunakan.");
else {
  fs.writeFileSync(
    "backend/.env",
    contoh.replace(
      "APP_PASSWORD=",
      "APP_PASSWORD=" + randomBytes(10).toString("hex"),
    ),
    { flag: "wx", mode: 0o600 },
  );
  console.log(
    "Buka backend/.env. Gunakan APP_PASSWORD untuk masuk. Isi GROQ_API_KEY untuk mode Groq.",
  );
}
