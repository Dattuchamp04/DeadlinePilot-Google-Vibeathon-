/**
 * DeadlinePilot Types
 */

export interface SubTask {
  title: string;
  minutes: number;
  order: number;
  completed?: boolean;
}

export interface Task {
  id: string;
  userId: string;
  title: string;
  description: string;
  dueDate: string; // ISO string or Date string
  priority: 'low' | 'medium' | 'high';
  category: string;
  estimatedMinutes: number;
  actualMinutes: number;
  status: 'pending' | 'completed';
  subtasks: SubTask[];
  riskScore: number;
  createdAt: string;
  updatedAt: string;
  lastReminderAt?: number;
}

export interface CriticalTask {
  taskId: string;
  riskScore: number;
  urgencyTier: 'critical' | 'high' | 'medium' | 'low';
  whyAtRisk: string;
  nextBestAction: string;
}

export interface TaskAnalysis {
  taskId: string;
  priorityScore: number;
  estimatedActualMinutes: number;
  subtasks: { title: string; minutes: number; order: number }[];
  conflicts: string[];
  recommendedPlan: string;
}

export interface SuggestedCalendarBlock {
  taskId: string;
  title: string;
  start: string; // ISO String
  end: string;   // ISO String
  reason: string;
  accepted?: boolean;
  status?: 'Suggested' | 'Accepted' | 'Offline confirmed' | 'Calendar synced';
}

export interface ProactiveNudge {
  tone: 'gentle' | 'firm' | 'urgent';
  message: string;
  triggerReason: string;
}

export interface LearningUpdate {
  insight: string;
  preferenceOrPattern: string;
}

export interface AgentCycleResult {
  globalRiskScore: number;
  reasoningSummary: string;
  criticalTasks: CriticalTask[];
  taskAnalyses: TaskAnalysis[];
  suggestedCalendarBlocks: SuggestedCalendarBlock[];
  proactiveNudges: ProactiveNudge[];
  learningUpdates: LearningUpdate[];
  timestamp: string;
  // Let's add trace details to render in the Agent Trace panel
  trace: {
    perceive: string[];
    reason: string[];
    plan: string[];
    act: string[];
    learn: string[];
  };
  impactMetrics?: {
    riskBefore: number;
    riskAfter: number;
    tasksRescued: number;
    focusHoursRecovered: number;
    nextBestAction: string;
  };
}

export interface LearningMetrics {
  completionRate: number;
  totalTasks: number;
  completedTasks: number;
  estimatedVsActualRatio: number;
  deadlineSaves: number;
  procrastinationRisk: number;
  categoryMultipliers: Record<string, number>;
}
