export interface SkillGapReport {
  diagnosis: string[];
  brutalFeedback: string;
  prioritization: {
    critical: string[];
    important: string[];
    optional: string[];
  };
  fixPlan: {
    task: string;
    constraint: string;
    expectedOutcome: string;
  }[];
  sevenDayPlan: {
    day: number;
    action: string;
    outcome: string;
  }[];
  realityScore: {
    skillLevel: number;
    skillLevelExplanation: string;
    marketReadiness: number;
    marketReadinessExplanation: string;
    interviewReadiness: number;
    interviewReadinessExplanation: string;
  };
}

export interface UserInput {
  goal: string;
  experienceLevel: string;
  domain: string;
  sample: string;
  githubUrl?: string;
  portfolioUrl?: string;
  resumeUrl?: string;
}

export interface LearningPathInput {
  longTermGoal: string;
  currentYear: string;
  timeline: string;
}

export interface LearningPathReport {
  overview: string;
  yearlyPlan: {
    year: string;
    focus: string;
    milestones: string[];
  }[];
  monthlyPlan: {
    month: string;
    focus: string;
    projects: string[];
  }[];
  weeklyPlan: {
    week: string;
    focus: string;
    tasks: string[];
  }[];
  dailyPlan: {
    day: string;
    action: string;
  }[];
  todoList: {
    topic: string;
    tasks: {
      id: string;
      task: string;
      completed: boolean;
    }[];
  }[];
}

export interface LearningResource {
  title: string;
  url: string;
  type: string;
  description: string;
}

export interface ResourceReport {
  resources: LearningResource[];
}
