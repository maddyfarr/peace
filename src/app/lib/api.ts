import { projectId, publicAnonKey } from '/utils/supabase/info';

const API_BASE_URL = `https://${projectId}.supabase.co/functions/v1/make-server-e0c52f5f`;

// Store access token (will be set by auth context)
let currentAccessToken: string | null = null;

export function setAccessToken(token: string | null) {
  currentAccessToken = token;
}

async function fetchAPI(endpoint: string, options: RequestInit = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${currentAccessToken || publicAnonKey}`,
    ...options.headers,
  };

  try {
    const response = await fetch(url, { ...options, headers });
    const data = await response.json();
    
    if (!response.ok) {
      console.error(`API Error (${endpoint}):`, data);
      throw new Error(data.error || 'API request failed');
    }
    
    return data;
  } catch (error) {
    console.error(`Network error calling ${endpoint}:`, error);
    throw error;
  }
}

export interface Moment {
  id: string;
  userId?: string;
  category: string;
  activity: string;
  feeling: string;
  note: string;
  timestamp: string;
  createdAt: string;
}

export interface MoodEntry {
  date: string;
  mood: string;
  updatedAt: string;
}

export interface Insights {
  totalMoments: number;
  categoryCounts: Record<string, number>;
  feelingCounts: Record<string, number>;
  categoryTopFeelings: Record<string, string>;
}

export const api = {
  // Moments
  async createMoment(moment: Omit<Moment, 'id' | 'createdAt'>): Promise<Moment> {
    const data = await fetchAPI('/moments', {
      method: 'POST',
      body: JSON.stringify(moment),
    });
    return data.moment;
  },

  async getMoments(): Promise<Moment[]> {
    const data = await fetchAPI('/moments');
    return data.moments || [];
  },

  // Mood
  async saveMood(date: string, mood: string): Promise<void> {
    await fetchAPI('/mood', {
      method: 'POST',
      body: JSON.stringify({ date, mood }),
    });
  },

  async getMood(date: string): Promise<MoodEntry | null> {
    const data = await fetchAPI(`/mood/${date}`);
    return data.mood;
  },

  // Insights
  async getInsights(): Promise<Insights> {
    return await fetchAPI('/insights');
  },
};