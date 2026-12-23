import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");
const nextBin = path.join(rootDir, "node_modules", "next", "dist", "bin", "next");
const rawArgs = process.argv.slice(2);
const command = rawArgs[0];

const args = [...rawArgs];
const env = { ...process.env };

if (process.platform === "win32") {
  // On Windows + Node 24, certain drives return EISDIR instead of EINVAL on fs.readlink().
  // Load our tiny readlink compatibility shim and use Turbopack locally while keeping Linux/Vercel untouched.
  const shimPath = path.join(__dirname, "patch-readlink.cjs").replace(/\\/g, "/");
  const escapedPath = shimPath.includes(" ") ? `"${shimPath}"` : shimPath;
  const reqFlag = `--require=${escapedPath}`;
  env.NODE_OPTIONS = env.NODE_OPTIONS ? `${env.NODE_OPTIONS} ${reqFlag}` : reqFlag;

  if ((command === "dev" || command === "build") && !args.includes("--turbopack")) {
    args.push("--turbopack");
  }
}

const child = spawn(process.execPath, [nextBin, ...args], {
  cwd: rootDir,
  stdio: "inherit",
  env,
});

child.on("error", (err) => {
  console.error("[run-next] Failed to launch Next.js:", err);
  process.exit(1);
});

child.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 0);
  }
});
