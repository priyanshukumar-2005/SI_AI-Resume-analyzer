const fs = require("fs");
let c = fs.readFileSync("backend/utils/aiService.js", "utf8");
const dl = String.fromCharCode(36);
const patch = `
/* ------- 6. Interview Questions Generator ------- */

const buildInterviewQuestionsSystemPrompt = () => [
  'You are an expert technical interviewer and career coach.',
  'Based on a candidate resume and target role, generate realistic interview questions.',
  '',
  'You will receive:',
  '1. A candidate resume as structured JSON.',
  '2. Their target role or job description.',
  '',
  'Return ONLY a single valid JSON object matching EXACTLY this shape:',
  '',
  '{',
  '  "questions": [',
  '    {',
  '      "category": "Technical" | "Behavioral" | "System Design" | "Project Deep-Dive" | "Cultural Fit" | "Role-specific",',
  '      "question": "string, the interview question",',
  '      "context": "string, why this question is relevant based on the resume",',
  '      "difficulty": "Easy" | "Medium" | "Hard",',
  '      "suggestedApproach": "string, tips on how to approach answering this question"',
  '    }',
  '  ],',
  '  "overallGuidance": "string, general interview prep advice based on the resume pattern"',
  '}',
  '',
  'Rules:',
  '- Generate 8-15 questions covering different categories.',
  '- Questions should be tailored to the candidate specific experience, skills, and target role.',
  '- Include 30% technical, 25% behavioral, 15% system design, 15% project deep-dive, 15% role-specific.',
  '- Return valid parseable JSON only.',
  '].join("\\\\n");' + String.fromCharCode(59) + String.fromCharCode(10) + String.fromCharCode(10) +
  'export const generateInterviewQuestions = async (resumeData) => {' + String.fromCharCode(10) +
  '  const userPrompt = [' + String.fromCharCode(10) +
  "    'Generate custom interview questions for this candidate:'," + String.fromCharCode(10) +
  "    ''," + String.fromCharCode(10) +
  "    'Full Resume:'," + String.fromCharCode(10) +
  '    JSON.stringify(resumeData, null, 2),' + String.fromCharCode(10) +
  "    ''," + String.fromCharCode(10) +
  "    'Target Role: ' + (resumeData.targetRole || 'Not specified')" + String.fromCharCode(10) +
  '  ].join("\\\\n");' + String.fromCharCode(10) +
  '  return callAI(userPrompt, userPrompt, 0.4);' + String.fromCharCode(10) +
  '};' + String.fromCharCode(10);

fs.writeFileSync("backend/utils/aiService.js", c + patch);
console.log("SUCCESS");
</parameter>
</create_file>
