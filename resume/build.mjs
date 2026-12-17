import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const output = mkdtempSync(join(tmpdir(), "cabralqa-"));
const locales = ["pt", "en"];
try {
  for (const locale of locales) {
    for (let pass = 0; pass < 2; pass++) {
      execFileSync("pdflatex", [
        "-no-shell-escape", "-halt-on-error", "-interaction=nonstopmode",
        `-output-directory=${output}`, `${locale}.tex`,
      ], { cwd: new URL(".", import.meta.url), stdio: "inherit" });
    }
  }
  for (const locale of locales) {
    copyFileSync(join(output, `${locale}.pdf`), new URL(`../public/rodrigo-cabral-${locale}.pdf`, import.meta.url));
  }
} finally {
  rmSync(output, { recursive: true, force: true });
}
