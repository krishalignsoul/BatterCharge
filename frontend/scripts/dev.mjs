import { networkInterfaces } from "node:os";
import { spawn } from "node:child_process";

const lanIp = Object.values(networkInterfaces())
  .flat()
  .find((iface) => iface && iface.family === "IPv4" && !iface.internal)
  ?.address;

if (lanIp) {
  console.log(`\n  ➜  LAN URL:   http://${lanIp}:3000/LandingPanel\n`);
}

const child = spawn("npx", ["next", "dev", "-H", "0.0.0.0"], {
  stdio: "inherit",
});

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
