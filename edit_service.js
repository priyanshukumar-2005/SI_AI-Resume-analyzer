const fs = require("fs");
let c = fs.readFileSync("backend/utils/aiService.js", "utf8");
const marker = "    return safeParseJSON(result.response.text());\n  }\n};";
const idx = c.lastIndexOf(marker);
if (idx < 0) { console.log("NOT FOUND"); process.exit(1); }
const dl = String.fromCharCode(36);
const patch = [
  "",
  "/* ------- 6. Interview Questions Generator ------- */",
  "",
  "const buildInterviewQuestionsSystemPrompt = () => `",
  "You are an expert technical interviewer and career coach.",
  "Based on a candidate resume and target role, generate realistic interview questions.",
  "",
  "You will receive:",
  "1. A candidate resume as structured JSON.",
  "2. Their target role or job description.",
  "",
  "Return ONLY a single valid JSON object matching EXACTLY this shape:",
  "",
  "{",
  '  "questions": [',
  "    {",
  '      "category": "Technical" | "Behavioral" | "System Design" | "Project Deep-Dive" | "Cultural Fit" | "Role-specific",',
  '      "question": "string, the interview question",',
  '      "context": "string, why this question is relevant based on the resume",',
  '      "difficulty": "Easy" | "Medium" | "Hard",',
  '      "suggestedApproach": "string, tips on how to approach answering this question"',
  "    }",
  "  ],",
: '  "overallGuidance": "string, general interview prep advice based on the resume pattern"',
Let me write a proper Node.js script that avoids template literals entirely!

<create_file>
<path>
c:/Users/BUNTY/Downloads/ai-resume-builder/ai-resume-builder/edit_service.js</path>
<content>const fs = require("fs");
let c = fs.readFileSync("backend/utils/aiService.js", "utf8");
const marker = "    return safeParseJSON(result.response.text());\n  }\n};";
const idx = c.lastIndexOf(marker);
if (idx < 0) { console.log("NOT FOUND, trying alternative..."); process.exit(1); }

const dl = String.fromCharCode(36);

const patchLines = [];
patchLines.push("");
patchLines.push("/* ------- 6. Interview Questions Generator ------- */");
patchLines.push("");
patchLines.push("const buildInterviewQuestionsSystemPrompt = () => `");
patchLines.push("You are an expert technical interviewer and career coach.");
patchLines.push("Based on a candidate resume and target role, generate realistic interview questions.");
patchLines.push("");
patchLines.push("You will receive:");
patchLines.push("1. A candidate resume as structured JSON.");
patchLines.push("2. Their target role or job description.");
patchLines.push("");
patchLines.push("Return ONLY a single valid JSON object matching EXACTLY this shape:");
patchLines.push("");
patchLines.push("{");
patchLines.push('  "questions": [');
patchLines.push("    {");
patchLines.push('      "category": "Technical" | "Behavioral" | "System Design" | "Project Deep-Dive" | "Cultural Fit" | "Role-specific",');
patchLines.push('      "question": "string, the interview question",');
patchLines.push('      "context": "string, why this question is relevant based on the resume",');
patchLines.push('      "difficulty": "Easy" | "Medium" | "Hard",');
patchLines.push('      "suggestedApproach": "string, tips on how to approach answering this question"');
patchLines.push("    }");
patchLines.push("  ],");
patchLines.push('  "overallGuidance": "string, general interview prep advice based on the resume pattern"');
patchLines.push("}");
patchLines.push("");
patchLines.push("Rules:");
patchLines.push("- Generate 8-15 questions covering different categories.");
patchLines.push("- Questions should be tailored to the candidate specific experience, skills, projects, and target role.");
patchLines.push("- Include 30% technical, 25% behavioral, 15% system design, 15% project deep-dive, 15% role-specific.");
patchLines.push("- Return valid parseable JSON only.");
patchLines.push("`.trim();");
patchLines.push("");
patchLines.push("export const generateInterviewQuestions = async (resumeData) => {");
patchLines.push("  const userPrompt = [");
patchLines.push("    'Generate custom interview questions for this candidate based on their resume:',");
patchLines.push("    '',");
patchLines.push("    'Full Resume:',");
patchLines.push("    JSON.stringify(resumeData, null, 2),");
patchLines.push("    '',");
patchLines.push("    'Target Role: ' + (resumeData.targetRole || 'Not specified')");
patchLines.push("  ].join('\\n');");
patchLines.push("  return callAI(buildInterviewQuestionsSystemPrompt(), userPrompt, 0.4);");
patchLines.push("};");
patchLines.push("");

const patch = patchLines.join("\n");

fs.writeFileSync("backend/utils/aiService.js", c.slice(0, idx + marker.length) + patch);
console.log("SUCCESS: Interview questions generator added");
</parameter>
</create_file>
