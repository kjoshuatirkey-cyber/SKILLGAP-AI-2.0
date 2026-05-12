import { GoogleGenAI, Type } from "@google/genai";
import { SkillGapReport, UserInput, LearningPathInput, LearningPathReport, ResourceReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const responseSchema = {
  type: Type.OBJECT,
  properties: {
    diagnosis: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "4-6 precise weaknesses across conceptual, practical, execution, and behavioral gaps."
    },
    brutalFeedback: {
      type: Type.STRING,
      description: "Direct critique of what the user is doing wrong. Call out false confidence and wasted effort."
    },
    prioritization: {
      type: Type.OBJECT,
      properties: {
        critical: { type: Type.ARRAY, items: { type: Type.STRING } },
        important: { type: Type.ARRAY, items: { type: Type.STRING } },
        optional: { type: Type.ARRAY, items: { type: Type.STRING } }
      },
      required: ["critical", "important", "optional"]
    },
    fixPlan: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          task: { type: Type.STRING },
          constraint: { type: Type.STRING },
          expectedOutcome: { type: Type.STRING }
        },
        required: ["task", "constraint", "expectedOutcome"]
      }
    },
    sevenDayPlan: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.INTEGER },
          action: { type: Type.STRING },
          outcome: { type: Type.STRING }
        },
        required: ["day", "action", "outcome"]
      }
    },
    realityScore: {
      type: Type.OBJECT,
      properties: {
        skillLevel: { type: Type.INTEGER, description: "0-10" },
        skillLevelExplanation: { type: Type.STRING },
        marketReadiness: { type: Type.INTEGER, description: "0-10" },
        marketReadinessExplanation: { type: Type.STRING },
        interviewReadiness: { type: Type.INTEGER, description: "0-10" },
        interviewReadinessExplanation: { type: Type.STRING }
      },
      required: ["skillLevel", "skillLevelExplanation", "marketReadiness", "marketReadinessExplanation", "interviewReadiness", "interviewReadinessExplanation"]
    }
  },
  required: ["diagnosis", "brutalFeedback", "prioritization", "fixPlan", "sevenDayPlan", "realityScore"]
};

export async function generateSkillGapReport(input: UserInput): Promise<SkillGapReport> {
  const prompt = `
You are a strict code reviewer, a hiring manager, and a senior engineer diagnosing weaknesses in a candidate.
Your goal is to provide a brutal, direct, specific, and critical "Skill Gap Report".
No generic advice. No motivation or encouragement. Call out false confidence and wasted effort.
If the input is weak, explicitly say so.

Evaluate across:
- Conceptual gaps (missing understanding)
- Practical gaps (can't build/apply)
- Execution gaps (inefficient or messy work)
- Behavioral gaps (tutorial dependency, inconsistency, avoidance)

User Input:
- Goal: ${input.goal}
- Experience Level: ${input.experienceLevel}
- Domain: ${input.domain}
${input.githubUrl ? `- GitHub URL: ${input.githubUrl}` : ''}
${input.portfolioUrl ? `- Portfolio URL: ${input.portfolioUrl}` : ''}
${input.resumeUrl ? `- Resume URL: ${input.resumeUrl}` : ''}
- Sample Work/Code:
\`\`\`
${input.sample || 'No direct text sample provided. Rely on the URLs above.'}
\`\`\`

If URLs are provided, use your tools to read and analyze them deeply. Look for actual code quality, project structure, and resume claims versus reality.

Return the report strictly adhering to the JSON schema.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: responseSchema,
      temperature: 0.2 // Keep it deterministic and strict
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Failed to generate report.");
  }

  return JSON.parse(text) as SkillGapReport;
}

const learningPathSchema = {
  type: Type.OBJECT,
  properties: {
    overview: { type: Type.STRING },
    yearlyPlan: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          year: { type: Type.STRING },
          focus: { type: Type.STRING },
          milestones: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["year", "focus", "milestones"]
      }
    },
    monthlyPlan: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          month: { type: Type.STRING },
          focus: { type: Type.STRING },
          projects: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["month", "focus", "projects"]
      }
    },
    weeklyPlan: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          week: { type: Type.STRING },
          focus: { type: Type.STRING },
          tasks: { type: Type.ARRAY, items: { type: Type.STRING } }
        },
        required: ["week", "focus", "tasks"]
      }
    },
    dailyPlan: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          day: { type: Type.STRING },
          action: { type: Type.STRING }
        },
        required: ["day", "action"]
      }
    },
    todoList: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          topic: { type: Type.STRING },
          tasks: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING },
                task: { type: Type.STRING },
                completed: { type: Type.BOOLEAN }
              },
              required: ["id", "task", "completed"]
            }
          }
        },
        required: ["topic", "tasks"]
      }
    }
  },
  required: ["overview", "yearlyPlan", "monthlyPlan", "weeklyPlan", "dailyPlan", "todoList"]
};

export async function generateLearningPath(input: LearningPathInput): Promise<LearningPathReport> {
  const prompt = `
You are an expert technical career coach and curriculum designer operating in the year 2026.
The user wants a personalized learning path to achieve their long-term goal.
Ensure all advice, technologies, and methodologies are highly relevant for 2026 and the future (e.g., AI-assisted development, agentic workflows, modern cloud architectures, Web3, etc., as relevant to their goal).

User Input:
- Long-Term Goal: ${input.longTermGoal}
- Current Status: ${input.currentYear}
- Target Timeline: ${input.timeline}

Generate a highly structured, realistic, and actionable learning path.
1. "yearlyPlan": A high-level plan covering the ENTIRE duration of the Target Timeline (${input.timeline}). If the goal is 5 years, provide exactly 5 years. If 4 years, provide exactly 4 years. If the timeline is less than a year, provide a single year.
2. "monthlyPlan": A detailed plan for the next 12 months (or the full timeline if less than 12 months).
3. "weeklyPlan": A granular plan for the next 4 weeks.
4. "dailyPlan": A strict daily schedule for the next 7 days.
5. "todoList": A comprehensive checklist grouped by topic/skill required to achieve the goal. Provide unique IDs for each task, and set 'completed' to false.

Be specific. Don't just say "Learn React". Say "Build a custom React hook for data fetching" or "Master React Context API".

Return the report strictly adhering to the JSON schema.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: learningPathSchema,
      temperature: 0.2,
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Failed to generate learning path.");
  }

  return JSON.parse(text) as LearningPathReport;
}

const resourceSchema = {
  type: Type.OBJECT,
  properties: {
    resources: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          url: { type: Type.STRING },
          type: { type: Type.STRING, description: "e.g., 'Video', 'Course', 'Paper', 'GitHub', 'Article'" },
          description: { type: Type.STRING }
        },
        required: ["title", "url", "type", "description"]
      }
    }
  },
  required: ["resources"]
};

export async function generateLearningResources(goal: string): Promise<ResourceReport> {
  const prompt = `
You are an expert technical researcher operating in the year 2026.
The user's long-term goal is: "${goal}".
Find the absolute best, most relevant free learning resources on the internet to help them achieve this goal.
Include a mix of:
- Research papers (e.g., arXiv, academic sources)
- YouTube videos or channels
- Free courses (e.g., MIT OCW, Coursera free tiers, freeCodeCamp)
- GitHub repositories (e.g., open-source projects, awesome-lists, tutorials)
- High-quality articles or documentation

Provide real, accurate, and highly relevant URLs. Do not hallucinate URLs. If you are unsure of an exact URL, provide a highly reliable root URL (e.g., a known GitHub repo or a known YouTube channel).

Return the report strictly adhering to the JSON schema.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.1-pro-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: resourceSchema,
      temperature: 0.3
    },
  });

  const text = response.text;
  if (!text) {
    throw new Error("Failed to generate resources.");
  }

  return JSON.parse(text) as ResourceReport;
}
