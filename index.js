const express = require("express");
const os = require("os");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// CPU monitoring variables
let oldCpuData = os.cpus();

// Function to calculate CPU usage per core
const calculateCpu = (newCpu, oldCpu) => {
  const oldTotal = Object.values(oldCpu.times).reduce((a, b) => a + b, 0);
  const newTotal = Object.values(newCpu.times).reduce((a, b) => a + b, 0);
  const idle = newCpu.times.idle - oldCpu.times.idle;
  const total = newTotal - oldTotal;
  const used = total - idle;
  return ((100 * used) / total).toFixed(1) + "%";
};

// Function to get current system stats
const getSystemStats = () => {
  // Memory calculations
  const totalMemory = os.totalmem();
  const freeMemory = os.freemem();
  const usedMemory = totalMemory - freeMemory;

  // CPU calculations
  const newCpuData = os.cpus();
  const cpuUsage = newCpuData.map((cpu, i) => ({
    core: i,
    usage: calculateCpu(cpu, oldCpuData[i]),
  }));

  // Update old CPU data for next calculation
  oldCpuData = newCpuData;

  return {
    totalMemory: (totalMemory / (1024 * 1024 * 1024)).toFixed(2),
    freeMemory: (freeMemory / (1024 * 1024 * 1024)).toFixed(2),
    usedMemory: (usedMemory / (1024 * 1024 * 1024)).toFixed(2),
    memoryUsagePercentage: ((usedMemory / totalMemory) * 100).toFixed(1),
    cpuUsage: cpuUsage,
    cpuCount: os.cpus().length,
    platform: os.platform(),
    architecture: os.arch(),
    hostname: os.hostname(),
    uptime: os.uptime(),
  };
};

// Routes
app.get("/", (req, res) => {
  const systemStats = getSystemStats();
  res.render("monitor", systemStats);
});

// API endpoint for real-time updates
app.get("/api/system-stats", (req, res) => {
  const systemStats = getSystemStats();
  res.json(systemStats);
});

// Additional API endpoints
app.get("/api/memory", (req, res) => {
  const totalMemory = os.totalmem();
  const freeMemory = os.freemem();
  const usedMemory = totalMemory - freeMemory;

  res.json({
    total: (totalMemory / (1024 * 1024 * 1024)).toFixed(2) + " GB",
    free: (freeMemory / (1024 * 1024 * 1024)).toFixed(2) + " GB",
    used: (usedMemory / (1024 * 1024 * 1024)).toFixed(2) + " GB",
    usagePercentage: ((usedMemory / totalMemory) * 100).toFixed(1) + "%",
  });
});

app.get("/api/cpu", (req, res) => {
  const newCpuData = os.cpus();
  const cpuUsage = newCpuData.map((cpu, i) => ({
    core: i,
    usage: calculateCpu(cpu, oldCpuData[i]),
    model: cpu.model,
    speed: cpu.speed,
  }));

  oldCpuData = newCpuData;
  res.json(cpuUsage);
});

app.get("/api/system-info", (req, res) => {
  res.json({
    platform: os.platform(),
    architecture: os.arch(),
    hostname: os.hostname(),
    uptime: os.uptime(),
    loadavg: os.loadavg(),
    cpuCount: os.cpus().length,
    release: os.release(),
    version: os.version(),
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong!" });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 System Monitor Server running on http://localhost:${PORT}`);
  console.log(`📊 Dashboard available at: http://localhost:${PORT}`);
  console.log(`🔌 API endpoints:`);
  console.log(`   • GET /api/system-stats - Complete system statistics`);
  console.log(`   • GET /api/memory - Memory usage details`);
  console.log(`   • GET /api/cpu - CPU usage per core`);
  console.log(`   • GET /api/system-info - System information`);
});

// Graceful shutdown
process.on("SIGINT", () => {
  console.log("\n⏹️  Shutting down System Monitor Server...");
  process.exit(0);
});

process.on("SIGTERM", () => {
  console.log("\n⏹️  Shutting down System Monitor Server...");
  process.exit(0);
});
