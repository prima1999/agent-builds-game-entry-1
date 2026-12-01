// Entry program for the make.fun bounty "The agent builds a game from one prompt".
// Its only job: carry POST.json from this repository into the output folder
// the grader reads. No network, no clock, no files outside the repository.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const repoDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const sourcePath = join(repoDir, "POST.json");
const targetPath = join(outputDir, "POST.json");

const postJson = readFileSync(sourcePath, "utf8");
const parsedPost = JSON.parse(postJson);
if (parsedPost === null || typeof parsedPost !== "object") {
  throw new Error("POST.json must hold a JSON object");
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(targetPath, postJson, "utf8");
