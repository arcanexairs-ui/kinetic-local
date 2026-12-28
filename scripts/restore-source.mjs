import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourceDir = path.join(root, ".source");
const parts = readdirSync(sourceDir)
  .filter((name) => /^part-\d{2}[a-d]?\.b64$/.test(name))
  .sort();

if (parts.length !== 12) {
  throw new Error(`Expected 12 source segments; found ${parts.length}.`);
}

const encoded = parts.map((name) => readFileSync(path.join(sourceDir, name), "utf8").trim()).join("");
const archive = Buffer.from(encoded, "base64");
const expectedSha256 = "c71bea1fbd3591e78ec2d233783ce5f86581f880b05dc9b6162edbd7bd635621";
const actualSha256 = createHash("sha256").update(archive).digest("hex");

if (actualSha256 !== expectedSha256) {
  throw new Error(`Source snapshot checksum mismatch: ${actualSha256}`);
}

const archivePath = path.join(tmpdir(), `kinetic-local-${process.pid}.tar.gz`);
writeFileSync(archivePath, archive);

try {
  const listing = execFileSync("tar", ["-tzf", archivePath], { encoding: "utf8" });
  const entries = listing.split("\n").filter(Boolean);
  for (const entry of entries) {
    const normalized = path.posix.normalize(entry.replace(/^\.\//, ""));
    if (normalized === ".." || normalized.startsWith("../") || path.posix.isAbsolute(normalized)) {
      throw new Error(`Unsafe path in source archive: ${entry}`);
    }
  }
  execFileSync("tar", ["-xzf", archivePath, "-C", root], { stdio: "inherit" });
} finally {
  rmSync(archivePath, { force: true });
}

console.log(`Restored ${parts.length} verified source segments into ${root}`);

// Apply the requested public-facing brand rename to website source files after
// restoring the verified source snapshot. Repository/project identifiers and URLs
// are intentionally untouched.
const websiteTextExtensions = new Set([".html", ".js", ".jsx", ".ts", ".tsx", ".css", ".scss", ".svg", ".json", ".webmanifest", ".xml"]);
const excludedDirectories = new Set([".git", ".source", "node_modules", "dist", "coverage", "docs", "tests", "__tests__"]);
let renamedOccurrences = 0;

function renameWebsiteBrand(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!excludedDirectories.has(entry.name)) {
        renameWebsiteBrand(path.join(directory, entry.name));
      }
      continue;
    }
    if (!entry.isFile() || !websiteTextExtensions.has(path.extname(entry.name).toLowerCase())) continue;
    const filePath = path.join(directory, entry.name);
    const source = readFileSync(filePath, "utf8");
    const updated = source.replace(/kinetic local/gi, (match) => {
      renamedOccurrences += 1;
      return "OurTown";
    });
    if (updated !== source) writeFileSync(filePath, updated, "utf8");
  }
}

renameWebsiteBrand(root);
console.log(`Applied OurTown website branding to ${renamedOccurrences} text occurrence(s).`);

// OURTOWN_CINEMATIC_OVERLAY_V1 — reapply the additive presentation layer after
// every source-archive extraction, because the archive is the canonical app source.
const packageStaticPath = path.join(root, "scripts", "package-static.mjs");
let packageStatic = readFileSync(packageStaticPath, "utf8");
const packageMarker = "/* OURTOWN_CINEMATIC_OVERLAY_V1 */";
if (!packageStatic.includes(packageMarker)) {
  const packageAnchor = "let html = read('index.html');";
  const outputAnchor = "fs.writeFileSync(path.join(dist,'index.html'),bootstrap);";
  if (!packageStatic.includes(packageAnchor) || !packageStatic.includes(outputAnchor)) {
    throw new Error("Could not locate the expected static-packager anchors; refusing to patch an unknown build script.");
  }
  packageStatic = packageStatic.replace(packageAnchor, packageAnchor + `
/* OURTOWN_CINEMATIC_OVERLAY_V1 */
const landingHtml = read('website/landing.html');
const overlayCss = read('website/ourtown-effects.css');
const overlayJs = read('website/ourtown-effects.js');
html = html.replace('</head>', '<style id="ourtown-effects">' + overlayCss + '</style></head>');
html = html.replace('</body>', '<script id="ourtown-effects-script">' + overlayJs + '</script></body>');
`);
  packageStatic = packageStatic.replace(outputAnchor, `
fs.writeFileSync(path.join(dist,'app.html'), bootstrap.replace(/KINETIC LOCAL/g, 'OurTown'));
fs.writeFileSync(path.join(dist,'index.html'), landingHtml);
const websiteAssets = path.join(root,'website','public');
if (fs.existsSync(websiteAssets)) {
  for (const item of fs.readdirSync(websiteAssets)) {
    fs.cpSync(path.join(websiteAssets,item), path.join(dist,item), { recursive: true });
  }
}
`);
  writeFileSync(packageStaticPath, packageStatic, "utf8");
  console.log("Applied OurTown landing-page, 3D interaction and soundtrack overlay to the static packager.");
}

// Keep the repository's built-in local server aligned with the deployed routes.
const serverPath = path.join(root, "server.mjs");
let server = readFileSync(serverPath, "utf8");
const serverAnchor = "const requested = raw === '/' ? '/index.html' : raw;";
const serverReplacement = "const requested = raw === '/' ? '/website/landing.html' : raw === '/app.html' ? '/index.html' : (raw.startsWith('/media/') || raw.startsWith('/audio/')) ? '/website/public' + raw : raw;";
if (server.includes(serverAnchor)) {
  server = server.replace(serverAnchor, serverReplacement);
  writeFileSync(serverPath, server, "utf8");
}
console.log("OurTown landing routes and asset paths are ready.");
