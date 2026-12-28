import { readdirSync, readFileSync, writeFileSync } from "fs";
const name = readdirSync("/input")[0];
const data = readFileSync("/input/" + name);
for (let i = 0; i < data.length; i++) {
  const c = data[i];
  if ((c >= 65 && c <= 90) || (c >= 97 && c <= 122)) data[i] = c ^ 32;
}
writeFileSync("/output/" + name.slice(0, -3) + ".out", data);
