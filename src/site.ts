import { existsSync } from "node:fs";
import { join } from "node:path";

// Resume links appear only once the PDF is actually in public/, so a click never fails.
// The site is served from /husky100/, so every internal link goes through url().
const base = import.meta.env.BASE_URL.replace(/\/$/, "");
export const url = (path: string) => base + path;

export const resumeUrl = url("/resume.pdf");
export const hasResume = existsSync(join(process.cwd(), "public", "resume.pdf"));
