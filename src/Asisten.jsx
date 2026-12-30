import React, { useState } from "react";
import { areas } from "./menu";

export default function Asisten({ terapkan }) {
  const [masuk, setMasuk] = useState(false);
  const [demo, setDemo] = useState(false);
  const [teks, setTeks] = useState("Mau ayam di PGA maksimal 25 ribu");
  const [draf, setDraf] = useState(null);
  const [info, setInfo] = useState("");
  const [sibuk, setSibuk] = useState(false);
  async function kirim(path, data) {
    setSibuk(true);
    setInfo("");
    try {
      const res = await fetch("/api/" + path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const hasil = await res.json();
      if (res.status === 401) {
        setMasuk(false);
        setDraf(null);
      }
      if (!res.ok) setInfo(hasil.error);
      else return hasil;
    } catch {
      setInfo("Server belum terhubung. Gunakan npm start.");
    } finally {
      setSibuk(false);
    }
  }
  async function login(e) {
    e.preventDefault();
    const hasil = await kirim("login", { password: e.target.sandi.value });
    if (hasil) {
      setMasuk(true);
      setDemo(hasil.simulasi);
    }
  }
  async function cari() {
    setDraf(null);
    const hasil = await kirim("ai/draf", { teks });
    if (!hasil) return;
    setDraf(hasil.draf);
    if (hasil.koreksi.length)
      setInfo(
        "Nilai bawaan dipakai untuk " +
          hasil.koreksi.join(", ") +
          ". Periksa sebelum menyimpan.",
      );
  }
  async function simpan() {
    const hasil = await kirim("simpan", draf);
    if (hasil) {
      terapkan(hasil);
      setDraf(null);
      setInfo("Preferensi tersimpan. Hasil pencarian ada di bawah.");
    }
  }
  return (
    <details className="asisten">
      <summary>Cari dengan AI</summary>
      {!masuk ? (
        <form onSubmit={login}>
          <label>
            Kata sandi aplikasi
            <input
              name="sandi"
              type="password"
              autoComplete="current-password"
              required
            />
          </label>
          <button disabled={sibuk}>Masuk</button>
        </form>
      ) : (
        <>
          <small>
            {demo
              ? "Simulasi lokal · dua contoh tetap, tanpa Groq"
              : "Groq · Tulis menu, area, dan anggaran saja. Jangan masukkan data pribadi."}
          </small>
          <div className="baris">
            <input
              aria-label="Permintaan menu"
              maxLength={300}
              disabled={sibuk}
              value={teks}
              onChange={(e) => {
                setTeks(e.target.value);
                setDraf(null);
                setInfo("");
              }}
            />
            <button disabled={sibuk} onClick={cari}>
              {sibuk ? "Tunggu…" : "Buat draf"}
            </button>
          </div>
          {draf && (
            <>
              <b>Draf pencarian · belum disimpan</b>
              <div className="baris">
                <label>
                  Menu
                  <select
                    value={draf.menu}
                    onChange={(e) => setDraf({ ...draf, menu: e.target.value })}
                  >
                    {[
                      "semua",
                      "ayam",
                      "nasi",
                      "telur",
                      "lele",
                      "ketoprak",
                      "mie",
                      "rendang",
                      "opor",
                    ].map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Lokasi
                  <select
                    value={draf.lokasi}
                    onChange={(e) =>
                      setDraf({ ...draf, lokasi: e.target.value })
                    }
                  >
                    {areas.map((m) => (
                      <option key={m}>{m}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Budget (Rp)
                  <input
                    type="number"
                    value={draf.budget || ""}
                    onChange={(e) =>
                      setDraf({ ...draf, budget: Number(e.target.value) })
                    }
                  />
                </label>
              </div>
            </>
          )}
        </>
      )}
      {info && <p role="status">{info}</p>}
      {masuk && (
        <div className="baris">
          {draf && (
            <button disabled={sibuk} onClick={simpan}>
              Konfirmasi dan simpan
            </button>
          )}
          <button
            disabled={sibuk}
            onClick={async () => {
              await kirim("logout", {});
              setMasuk(false);
              setDraf(null);
            }}
          >
            Keluar
          </button>
        </div>
      )}
    </details>
  );
}
