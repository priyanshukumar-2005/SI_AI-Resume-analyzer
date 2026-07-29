const fs = require("fs");
let c = fs.readFileSync("backend/utils/aiService.js", "utf8");
let idx = c.lastIndexOf("/* ------- 6. Interview Questions Generator ------- */");
if (idx >= 0) { c = c.substring(0, idx); }
c = c.trimEnd() + "\n";
console.log("Trimmed OK, length=" + c.length);
fs.writeFileSync("backend/utils/aiService.js", c);
console.log("SUCCESS");
