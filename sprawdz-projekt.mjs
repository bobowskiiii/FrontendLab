// Sprawdza, czy Twój projekt ma wszystko, czego wymaga dane laboratorium.
// Uruchom w katalogu głównym projektu:  node sprawdz-projekt.mjs 6   (lub 7, 8)
import fs from "node:fs";

const lab = process.argv[2];
const files = {
  6: [
    ["src/app/layout.tsx", "layout główny (Lab 5)"],
    ["src/app/page.tsx", "strona główna (Lab 5)"],
    ["src/app/(blog)/layout.tsx", "layout grupy (blog)"],
    ["src/app/(blog)/posts/page.tsx", "lista wpisów"],
    ["src/app/(blog)/posts/[slug]/page.tsx", "strona wpisu ([slug] – w Lab 6 zmienisz na [id])"],
    ["src/components/Navbar.tsx", "Navbar"],
    ["src/components/PostCard.tsx", "PostCard"],
    ["src/components/PostGrid.tsx", "PostGrid"],
    ["src/lib/posts.ts", "dane lokalne (w Lab 6 zostaną zastąpione API)"],
    ["src/lib/demo-delay.ts", "pomocnik z paczki Lab 6"],
  ],
  7: [
    ["src/lib/api.ts", "warstwa danych z Lab 6"],
    ["src/app/(blog)/posts/[id]/page.tsx", "strona wpisu po [id] (Lab 6)"],
    ["src/components/Comments.tsx", "Comments (Lab 6)"],
    ["src/components/FavoriteButton.tsx", "FavoriteButton (Lab 6)"],
    ["src/components/PostSearch.tsx", "PostSearch (Lab 6)"],
    ["src/lib/db.ts", "magazyn notatek z paczki Lab 7"],
    ["src/app/notes/page.tsx", "strona /notes z paczki Lab 7"],
    ["requests.http", "zapytania testowe z paczki Lab 7"],
  ],
  8: [
    ["src/lib/db.ts", "magazyn notatek"],
    ["src/lib/validation.ts", "schemat Zod (Lab 7)"],
    ["src/app/api/notes/route.ts", "REST API (Lab 7)"],
    ["src/app/api/notes/[id]/route.ts", "REST API (Lab 7)"],
    ["src/app/notes/actions.ts", "Server Actions (Lab 7)"],
    ["src/app/notes/new/page.tsx", "nowa notatka (Lab 7)"],
    ["src/app/notes/[id]/edit/page.tsx", "edycja notatki (Lab 7)"],
    ["src/components/NoteCard.tsx", "NoteCard (Lab 7)"],
    ["src/components/NoteForm.tsx", "NoteForm (Lab 7)"],
    ["src/lib/users.ts", "konta demo z paczki Lab 8"],
    [".env.example", "przykład zmiennych z paczki Lab 8"],
  ],
};
const deps = { 6: [], 7: ["zod"], 8: ["zod", "next-auth", "bcryptjs", "tailwindcss", "@tailwindcss/postcss", "postcss"] };

if (!files[lab]) { console.log("Użycie: node sprawdz-projekt.mjs 6|7|8"); process.exit(2); }
let missing = 0;
for (const [p, d] of files[lab]) {
  const ok = fs.existsSync(p);
  if (!ok) missing++;
  console.log(`${ok ? "OK     " : "BRAK   "} ${p}  – ${d}`);
}
let pkg = {};
try { pkg = JSON.parse(fs.readFileSync("package.json", "utf8")); } catch { console.log("BRAK   package.json (uruchom skrypt w katalogu głównym projektu)"); missing++; }
const all = { ...pkg.dependencies, ...pkg.devDependencies };
for (const d of deps[lab]) {
  const ok = d in all;
  if (!ok) missing++;
  console.log(`${ok ? "OK     " : "BRAK   "} pakiet ${d}${ok ? "" : "  → npm install " + d}`);
}
if (lab === "7") {
  const nav = fs.existsSync("src/components/Navbar.tsx") && fs.readFileSync("src/components/Navbar.tsx", "utf8").includes("/notes");
  console.log(`${nav ? "OK     " : "UWAGA  "} link „Notatki” w Navbar${nav ? "" : "  → dodaj { href: \"/notes\", label: \"Notatki\" }"}`);
  const gi = fs.existsSync(".gitignore") && fs.readFileSync(".gitignore", "utf8").includes("/data");
  console.log(`${gi ? "OK     " : "UWAGA  "} wpis /data w .gitignore${gi ? "" : "  → dopisz linię /data"}`);
}
if (lab === "8" && fs.existsSync("data/notes.json")) console.log("UWAGA   usuń data/notes.json (notatki zyskują pole userId)");
console.log(missing ? `\nBrakuje elementów: ${missing}. Uzupełnij je przed rozpoczęciem laboratorium.` : "\nWszystko gotowe.");
process.exit(missing ? 1 : 0);
