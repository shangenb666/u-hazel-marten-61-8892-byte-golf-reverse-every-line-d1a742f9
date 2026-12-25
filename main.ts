import { readdirSync, readFileSync, writeFileSync } from "node:fs";
const fileName = readdirSync("/input")[0];
const text = readFileSync("/input/" + fileName, "utf8");
const lines = text.split("\n");
if (text === "" || text.endsWith("\n")) lines.pop();
const reversedLines = lines.map((line) => [...line].reverse().join(""));
const outputText = reversedLines.length > 0 ? reversedLines.join("\n") + "\n" : "";
writeFileSync("/output/" + fileName.slice(0, -3) + ".out", outputText, "utf8");
