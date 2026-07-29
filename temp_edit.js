const fs = require("fs");
const c = fs.readFileSync("backend/utils/aiService.js", "utf8");
const marker = "    return safeParseJSON(result.response.text());\n  }\n};";
const idx = c.lastIndexOf(marker);
if (idx < 0) { console.log("NOT FOUND"); process.exit(1); }

const dollar = String.fromCharCode(36);
const patch = "\n/* ------- 6. Interview Questions Generator ------- */\n\nconst buildInterviewQuestionsSystemPrompt = () => `\nYou are an expert technical interviewer and career coach.\nBased on a candidate resume and target role, generate realistic interview questions.\n\nYou will receive:\n1. A candidate resume as structured JSON.\n2. Their target role or job description.\n\nReturn ONLY a single valid JSON object matching EXACTLY this shape:\n\n{\n  \"questions\": [\n    {\n      \"category\": \"Technical\" | \"Behavioral\" | \"System Design\" | \"Project Deep-Dive\" | \"Cultural Fit\" | \"Role-specific\",\n      \"question\": \"string, the interview question\",\n      \"context\": \"string, why this question is relevant based on the resume\",\n      \"difficulty\": \"Easy\" | \"Medium\" | \"Hard\",\n      \"suggestedApproach\": \"string, tips on how to approach answering this question\"\n    }\n  ],\n  \"overallGuidance\": \"string, general interview prep advice based on the resume pattern\"\n}\n\nRules:\n- Generate 8-15 questions covering different categories.\n- Questions should be tailored to the candidate specific experience, skills, projects, and target role.\n- Include 30% technical, 25% behavioral, 15% system design, 15% project deep-dive, 15% role-specific.\n- Return valid parseable JSON only.\n`.trim();\n\nexport const generateInterviewQuestions = async (resumeData) => {\n  const userPrompt = `\nGenerate custom interview questions for this candidate based on their resume:\n\nFull Resume:\n" + dollar + "{JSON.stringify(resumeData, null, 2)}\n\nTarget Role: " + dollar + "{resumeData.targetRole || \"Not specified\"}\n`.trim();\n  return callAI(buildInterviewQuestionsSystemPrompt(), userPrompt, 0.4);\n};\n";

fs.writeFileSync("backend/utils/aiService.js", c.slice(0, idx + marker.length) + patch);
console.log("SUCCESS");
</｜｜DSML｜｜parameter>
</create_file>
