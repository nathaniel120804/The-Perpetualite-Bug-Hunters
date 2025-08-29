const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.static("public"));

// Path to JSON file
const reportsFile = path.join(__dirname, "reports.json");

// Load existing reports from file (or empty array if file doesn’t exist yet)
let reports = [];
if (fs.existsSync(reportsFile)) {
  const data = fs.readFileSync(reportsFile);
  try {
    reports = JSON.parse(data);
  } catch (err) {
    reports = [];
  }
}

// Submit a bug report
app.post("/api/report", (req, res) => {
  const { bug } = req.body;
  if (!bug) {
    return res.status(400).json({ message: "Bug description is required" });
  }

  const report = { id: Date.now(), bug };

  // Add to memory
  reports.push(report);

  // Save to JSON file
  fs.writeFileSync(reportsFile, JSON.stringify(reports, null, 2));

  res.json({ message: "Bug report saved!", report });
});

// View all reports
app.get("/api/reports", (req, res) => {
  res.json(reports);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
