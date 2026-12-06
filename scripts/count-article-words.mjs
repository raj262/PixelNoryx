import fs from "fs";
const t = fs.readFileSync("lib/article-bodies.ts", "utf8");
const re = /"([^"]+)":\s*`([\s\S]*?)`,/g;
let m;
while ((m = re.exec(t))) {
  const words = m[2].replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  console.log(`${words}\t${m[1]}`);
}
