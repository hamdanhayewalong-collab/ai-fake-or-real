export enum AppState {
  SPLASH = 'SPLASH',
  DASHBOARD = 'DASHBOARD',
  DETECTION_EMPTY = 'DETECTION_EMPTY',
  MEDIA_SELECTED = 'MEDIA_SELECTED',
  PROCESSING = 'PROCESSING',
  SUCCESS_CONFIRM = 'SUCCESS_CONFIRM',
  DEEP_DIVE = 'DEEP_DIVE',
  BUSINESS_CANVAS = 'BUSINESS_CANVAS'
}

export interface StoryboardStep {
  id: number;
  pictureNumber: string;
  phase: string;
  title: string;
  prompt: string;
  description: string;
  targetState: AppState;
}

export interface Anomaly {
  category: string;
  confidence: number;
  description: string;
  severity: 'high' | 'medium' | 'low';
}

export interface MockVideo {
  id: string;
  name: string;
  duration: string;
  durationSeconds: number;
  fileSize: string;
  type: 'AI' | 'Authentic';
  score: number; // probability of being AI
  anomalies: Anomaly[];
  description: string;
  thumbnailUrl: string;
}
