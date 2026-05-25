import bcrypt from "bcryptjs";
import { query } from "./pool.js";

const DEMO_USERS = [
  { name: "Demo Student", email: "student@test.com", password: "student123", role: "student" },
  { name: "Demo Admin", email: "admin@test.com", password: "admin123", role: "admin" },
];

export async function seed() {
  for (const user of DEMO_USERS) {
    const existing = await query("SELECT id FROM users WHERE email = ? LIMIT 1", [user.email]);
    if (existing.length > 0) continue;

    const passwordHash = await bcrypt.hash(user.password, 10);
    await query(
      "INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)",
      [user.name, user.email, passwordHash, user.role],
    );
  }
}
