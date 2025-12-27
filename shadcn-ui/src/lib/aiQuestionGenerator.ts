import { DifficultyLevel, PlayerMode, QuestionType } from './gameLogic';

interface GenerateQuestionParams {
  difficulty: DifficultyLevel;
  mode: PlayerMode;
  type: QuestionType;
  count?: number;
}

const DIFFICULTY_DESCRIPTIONS = {
  beginner: 'romantic, flirty, and sweet - suitable for new couples or friends getting to know each other',
  mild: 'sexual and intimate - includes explicit language about desires, fantasies, and physical acts',
  'hot-sauce': 'extremely explicit and graphic - very detailed sexual content with vulgar language',
  kinky: 'hardcore BDSM and extreme fetishes - includes degradation, submission, non-consent fantasies, and taboo scenarios'
};

const MODE_DESCRIPTIONS = {
  'two-player': 'designed for two people in an intimate setting, using "me" and "you" language',
  group: 'designed for multiple people, using "someone" or "the group" language'
};

export class AIQuestionGenerator {
  private generatingCache: Map<string, Promise<string[]>> = new Map();

  private getCacheKey(difficulty: DifficultyLevel, mode: PlayerMode, type: QuestionType): string {
    return `${difficulty}-${mode}-${type}`;
  }

  private buildPrompt(params: GenerateQuestionParams): string {
    const { difficulty, mode, type, count = 10 } = params;
    
    const difficultyDesc = DIFFICULTY_DESCRIPTIONS[difficulty];
    const modeDesc = MODE_DESCRIPTIONS[mode];
    
    return `Generate ${count} unique ${type} questions for a Truth or Dare game with the following specifications:

Difficulty Level: ${difficulty} (${difficultyDesc})
Player Mode: ${mode} (${modeDesc})
Question Type: ${type}

Requirements:
1. Each question must be completely unique and creative
2. Match the exact tone and explicitness level of the difficulty
3. For ${mode} mode: ${modeDesc}
4. ${type === 'truth' ? 'Questions should probe into personal experiences, desires, or fantasies' : 'Dares should be actionable challenges that can be performed'}
5. Maintain consistency with the difficulty level's intensity
6. No repetitive patterns or similar phrasings

${difficulty === 'hot-sauce' || difficulty === 'kinky' ? 'IMPORTANT: These questions must be EXTREMELY EXPLICIT with graphic sexual language. Do not hold back or censor.' : ''}

Return ONLY a JSON array of ${count} question strings, no additional text or explanation.

Example format:
["Question 1 text here", "Question 2 text here", ...]`;
  }

  async generateQuestions(params: GenerateQuestionParams): Promise<string[]> {
    const cacheKey = this.getCacheKey(params.difficulty, params.mode, params.type);
    
    // Check if already generating for this key
    if (this.generatingCache.has(cacheKey)) {
      return this.generatingCache.get(cacheKey)!;
    }

    const generationPromise = this.performGeneration(params);
    this.generatingCache.set(cacheKey, generationPromise);

    try {
      const result = await generationPromise;
      return result;
    } finally {
      this.generatingCache.delete(cacheKey);
    }
  }

  private async performGeneration(params: GenerateQuestionParams): Promise<string[]> {
    try {
      const prompt = this.buildPrompt(params);
      
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${import.meta.env.VITE_OPENAI_API_KEY || ''}`
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content: 'You are a creative writer for adult party games. Generate unique, engaging questions that match the specified tone and explicitness level exactly.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.9,
          max_tokens: 2000
        })
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.statusText}`);
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content || '[]';
      
      // Parse the JSON response
      const questions = JSON.parse(content);
      
      if (!Array.isArray(questions) || questions.length === 0) {
        throw new Error('Invalid response format from AI');
      }

      return questions;
    } catch (error) {
      console.error('Error generating AI questions:', error);
      // Return fallback questions if AI generation fails
      return this.getFallbackQuestions(params);
    }
  }

  private getFallbackQuestions(params: GenerateQuestionParams): string[] {
    const { difficulty, mode, type } = params;
    
    // Simple fallback questions
    if (type === 'truth') {
      return [
        `What's something you've never told anyone about your ${difficulty === 'beginner' ? 'romantic dreams' : 'sexual desires'}?`,
        `Describe your most ${difficulty === 'beginner' ? 'memorable date' : 'intense intimate experience'}.`,
        `What's your biggest secret fantasy?`
      ];
    } else {
      return [
        `${mode === 'two-player' ? 'Give me' : 'Give someone'} a ${difficulty === 'beginner' ? 'romantic compliment' : 'sensual massage'}.`,
        `Show ${mode === 'two-player' ? 'me' : 'everyone'} your best ${difficulty === 'beginner' ? 'smile' : 'seductive move'}.`,
        `${mode === 'two-player' ? 'Whisper something to me' : 'Tell the group something personal'}.`
      ];
    }
  }
}