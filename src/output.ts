import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export function outputDirectory(env: NodeJS.ProcessEnv = process.env): string {
  return env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

export function writeEntry(text: string, directory = outputDirectory()): string {
  mkdirSync(directory, { recursive: true });
  const path = join(directory, "entry.txt");
  writeFileSync(path, text, { encoding: "utf8", flag: "w" });
  return path;
}
