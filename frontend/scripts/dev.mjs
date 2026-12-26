import { createServer } from "node:net";
import { networkInterfaces } from "node:os";
import { spawn } from "node:child_process";

const lanIp = Object.values(networkInterfaces())
  .flat()
  .find((iface) => iface && iface.family === "IPv4" && !iface.internal)
  ?.address;

const isFree = (port) =>
  new Promise((resolve) => {
    const server = createServer();
    server.once("error", () => resolve(false));
    server.listen(port, () => server.close(() => resolve(true)));
  });

// Next moves to the next free port by itself; find the same one for the LAN URL.
let port = 3000;
while (port < 3010 && !(await isFree(port))) port += 1;

if (lanIp) {
  console.log(`\n  ➜  LAN URL:   http://${lanIp}:${port}/home\n`);
}

// No "-H 0.0.0.0" here: it hides this server from other projects, so two can share port 3000.
const child = spawn("npx", ["next", "dev"], {
  stdio: "inherit",
});

child.on("exit", (code) => {
  process.exit(code ?? 0);
});
