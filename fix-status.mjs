import fs from "fs";

const db = JSON.parse(fs.readFileSync("db.json", "utf-8"));

for (const type of ["singles", "boosters"]) {
  db[type] = db[type].map((p) => ({ ...p, status: p.status ?? "published" }));
}

fs.writeFileSync("db.json", JSON.stringify(db, null, 2));