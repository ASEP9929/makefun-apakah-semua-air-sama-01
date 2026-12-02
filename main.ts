import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Tidak — kalau semua air sama, kenapa air matamu asin, air laut tak bisa diminum, dan air botol yang paling polos justru paling mahal?";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
