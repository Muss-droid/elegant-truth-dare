import { Question } from './gameLogic';

const STORAGE_KEY = 'truth-or-dare-questions';

export interface StoredGameData {
  questions: Question[];
  lastPlayed: string;
  gameSettings: {
    difficulty: string;
    mode: string;
  };
}

export class StorageManager {
  static saveQuestions(questions: Question[], difficulty: string, mode: string): void {
    const data: StoredGameData = {
      questions,
      lastPlayed: new Date().toISOString(),
      gameSettings: { difficulty, mode }
    };
    
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (error) {
      console.error('Failed to save questions to localStorage:', error);
    }
  }

  static loadQuestions(): StoredGameData | null {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Failed to load questions from localStorage:', error);
      return null;
    }
  }

  static clearStorage(): void {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Failed to clear localStorage:', error);
    }
  }

  static getStorageSize(): number {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? data.length : 0;
    } catch (error) {
      return 0;
    }
  }
}