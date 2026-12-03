// Build a publishable @metosank/protobuf-unicode package from the upstream
// @bufbuild/protobuf build output. This does not publish anything.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "../..");
const upstreamDir = path.join(root, "packages/protobuf");
const upstreamPkgPath = path.join(upstreamDir, "package.json");
const upstreamPkg = JSON.parse(fs.readFileSync(upstreamPkgPath, "utf8"));

const version = fs.readFileSync(path.join(here, "VERSION"), "utf8").trim();
if (!/^\d+\.\d+\.\d+-unicode\.\d+$/.test(version)) {
  throw new Error(`invalid VERSION in packaging/protobuf-unicode/VERSION: ${version}`);
}
if (!version.startsWith(`${upstreamPkg.version}-unicode.`)) {
  throw new Error(
    `VERSION ${version} does not match upstream version ${upstreamPkg.version}`,
  );
}

const distSrc = path.join(upstreamDir, "dist");
if (!fs.existsSync(distSrc)) {
  throw new Error(`${distSrc} not found; run the @bufbuild/protobuf build first`);
}

const distDst = path.join(here, "dist");
fs.rmSync(distDst, { recursive: true, force: true });
fs.cpSync(distSrc, distDst, { recursive: true });

for (const rel of ["dist/cjs/registry.js", "dist/esm/registry.js"]) {
  const text = fs.readFileSync(path.join(here, rel), "utf8");
  if (!text.includes("\\p{L}") || !text.includes("\\p{N}")) {
    throw new Error(`${rel} does not contain the Unicode identifier patch`);
  }
}

fs.copyFileSync(path.join(root, "LICENSE"), path.join(here, "LICENSE"));

const pkg = { ...upstreamPkg };
delete pkg.scripts;
delete pkg.devDependencies;
pkg.name = "@metosank/protobuf-unicode";
pkg.version = version;
pkg.description =
  "Unofficial fork of @bufbuild/protobuf with Unicode identifier support. AI-assisted, use with caution.";
pkg.homepage = "https://github.com/metosank/protobuf-es-unicode";
pkg.repository = {
  type: "git",
  url: "git+https://github.com/metosank/protobuf-es-unicode.git",
  directory: "packages/protobuf",
};
pkg.bugs = { url: "https://github.com/metosank/protobuf-es-unicode/issues" };
pkg.keywords = [...(pkg.keywords ?? []), "unicode", "cjk"];
pkg.files = ["dist/**", "README.md", "LICENSE", "THIRD_PARTY_NOTICES.md"];
pkg.publishConfig = { access: "public" };

fs.writeFileSync(
  path.join(here, "package.json"),
  JSON.stringify(pkg, null, 2) + "\n",
);

console.log(`built @metosank/protobuf-unicode@${version} in ${here}`);
