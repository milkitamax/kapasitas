
import bcrypt from "bcryptjs";
import { sambung } from "./lib-db.js";

// Membaca daftar admin dari .env
let accounts = [];

try {
  accounts = JSON.parse(process.env.ADMIN_ACCOUNTS ?? "[]");
} catch {
  console.error("Format ADMIN_ACCOUNTS tidak valid.");
  process.exit(1);
}

// Memastikan daftar admin tersedia
if (!Array.isArray(accounts) || accounts.length === 0) {
  console.error("ADMIN_ACCOUNTS belum diisi.");
  process.exit(1);
}

// Validasi setiap akun
const emails = new Set();

for (const [i, a] of accounts.entries()) {
  a.email = (a.email ?? "").trim().toLowerCase();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(a.email)) {
    console.error(`Email admin ke-${i + 1} tidak valid.`);
    process.exit(1);
  }

  if (
    !a.password ||
    a.password.length < 10 ||
    !/[A-Za-z]/.test(a.password) ||
    !/[0-9]/.test(a.password)
  ) {
    console.error(`Password admin ke-${i + 1} minimal 10 karakter, kombinasi huruf dan angka.`);
    process.exit(1);
  }

  if (!a.nama || !a.phone) {
    console.error(`Nama dan nomor telepon admin ke-${i + 1} wajib diisi.`);
    process.exit(1);
  }

  if (emails.has(a.email)) {
    console.error(`Email duplikat: ${a.email}`);
    process.exit(1);
  }

  emails.add(a.email);
}

const { client } = sambung();

try {
  await client.connect();
  await client.query("BEGIN");

  for (const a of accounts) {
    const hash = await bcrypt.hash(
      a.password,
      Number(process.env.BCRYPT_COST ?? 12)
    );

    const result = await client.query(
      `INSERT INTO users
        (full_name, email, phone, password_hash, role)
       VALUES ($1, $2, $3, $4, 'admin')
       ON CONFLICT (lower(email))
       DO UPDATE SET
         full_name = EXCLUDED.full_name,
         password_hash = EXCLUDED.password_hash,
         role = 'admin',
         is_active = TRUE,
         deactivation_reason = NULL,
         deactivated_at = NULL,
         token_version = users.token_version + 1,
         updated_at = now()
       RETURNING (xmax = 0) AS dibuat`,
      [a.nama, a.email, a.phone, hash]
    );

    console.log(
      result.rows[0].dibuat
        ? `Admin dibuat: ${a.email}`
        : `Admin diperbarui: ${a.email}`
    );
  }

  await client.query("COMMIT");
  console.log(`Selesai. Total admin diproses: ${accounts.length}`);
} catch (e) {
  await client.query("ROLLBACK").catch(() => {});
  console.error("Gagal:", e.message);
  process.exitCode = 1;
} finally {
  await client.end().catch(() => {});
}
