const fs = require("fs");
let c = fs.readFileSync("backend/utils/aiService.js", "utf8");

// Remove existing placeholder if present
let idx = c.lastIndexOf("/* ------- 6. Interview Questions Generator ------- */");
if (idx >= 0) {
  c = c.substring(0, idx);
}
c = c.trimEnd() + "\n";

// Build the new code block
let code = [];
code.push("");
code.push("/* ------- 6. Interview Questions Generator ------- */");
code.push("");
code.push("const buildInterviewQuestionsSystemPrompt = () => {");
code.push('  var prompt = "";');
code.push('  prompt += "You are an expert technical interviewer and career coach.\\n";');
code.push('  prompt += "Based on resume data, generate realistic interview questions tailored to the resume.\\n";');
code.push('  prompt += "\\n";');
code.push('  prompt += "Return ONLY valid JSON matching this shape:\\n";');
code.push('  prompt += "{\\n";');
code.push('  prompt += "  \\"questions\\": [\\n";');
code.push('  prompt += "    {\\n";');
code.push('  prompt += "      \\"category\\": \\"Technical\\" | \\"Behavioral\\" | \\"System Design\\" | \\"Project Deep-Dive\\" | \\"Role-specific\\",\\n";');
code.push('  prompt += "      \\"question\\": \\"string\\",\\n";');
code.push('  prompt += "      \\"context\\": \\"string, why relevant based on resume\\",\\n";');
code.push('  prompt += "      \\"difficulty\\": \\"Easy\\" | \\"Medium\\" | \\"Hard\\",\\n";');
code.push('  prompt += "      \\"suggestedApproach\\": \\"string, answering tips\\"\\n";');
code.push('  prompt += "    }\\n";');
code.push('  prompt += "  ],\\n";');
code.push('  prompt += "  \\"overallGuidance\\": \\"string, general interview prep advice\\"\\n";');
code.push('  prompt += "}\\n";');
code.push('  prompt += "\\n";');
code.push('  prompt += "Rules: Generate 8-15 questions covering different categories. Include 30% technical, 25% behavioral, 15% system design, 15% project deep-dive, 15% role-specific. Return valid JSON only.\\n";');
code.push('  return prompt;');
code.push("};");
code.push("");
code.push("export const generateInterviewQuestions = async (resumeData) => {");
code.push('  var userPrompt = "";');
code.push('  userPrompt += "Generate custom interview questions for this candidate based on their resume:\\n\\n";');
code.push('  userPrompt += "Full Resume:\\n";');
code.push('  userPrompt += JSON.stringify(resumeData, null, 2) + "\\n\\n";');
code.push('  userPrompt += "Target Role: " + (resumeData.targetRole || "Not specified");');
code.push("  return callAI(buildInterviewQuestionsSystemPrompt(), userPrompt, 0.4);");
code.push("};");
code.push("");

code.push("/* ===================================================================");
code.push("   INTERVIEW QUESTIONS ROUTE HANDLER");
code.push("   =================================================================== */");
code.push("");

c += code.join("\n");
fs.writeFileSync("backend/utils/aiService.js", c);
console.log("SUCCESS");
</parameter>
</create_file>
