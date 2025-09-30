export type DifficultyLevel = 'beginner' | 'mild' | 'hot-sauce' | 'kinky';
export type PlayerMode = 'two-player' | 'group';
export type QuestionType = 'truth' | 'dare';

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  difficulty: DifficultyLevel;
  mode: PlayerMode;
}

// Predefined question pools for different combinations
const questionPools: Record<DifficultyLevel, Record<PlayerMode, Record<QuestionType, string[]>>> = {
  beginner: {
    'two-player': {
      truth: [
        "What's your favorite memory of us together?",
        "What's the silliest thing you've ever done?",
        "What's your biggest fear?",
        "What's your favorite movie and why?",
        "What's the best compliment you've ever received?",
        "What's your dream vacation destination?",
        "What's your favorite childhood memory?",
        "What's the weirdest food you've ever tried?"
      ],
      dare: [
        "Do your best impression of a celebrity",
        "Sing your favorite song out loud",
        "Do 10 jumping jacks",
        "Tell a joke",
        "Dance for 30 seconds",
        "Make a funny face and hold it for 10 seconds",
        "Do your best animal impression",
        "Speak in an accent for the next 3 rounds"
      ]
    },
    group: {
      truth: [
        "What's the most embarrassing thing that happened to you in school?",
        "What's your hidden talent?",
        "What's the worst movie you've ever seen?",
        "What's your biggest pet peeve?",
        "What's the strangest dream you've ever had?",
        "What's your favorite pizza topping?",
        "What's the most unusual thing in your room?",
        "What's your go-to karaoke song?"
      ],
      dare: [
        "Do your best robot dance",
        "Speak only in questions for the next 2 rounds",
        "Do your best superhero pose",
        "Sing the alphabet backwards",
        "Do 5 push-ups",
        "Tell everyone your most used emoji",
        "Do your best impression of someone in the group",
        "Make up a short rap about pizza"
      ]
    }
  },
  mild: {
    'two-player': {
      truth: [
        "What's something you've never told me before?",
        "What's your biggest insecurity?",
        "What's the most romantic thing someone has done for you?",
        "What's your biggest turn-off in a person?",
        "What's something you wish you were better at?",
        "What's your most embarrassing moment?",
        "What's the last lie you told?",
        "What's something you're secretly proud of?"
      ],
      dare: [
        "Text your ex 'hey'",
        "Let me go through your phone for 2 minutes",
        "Do your sexiest dance move",
        "Call a random contact and sing happy birthday",
        "Post an embarrassing photo on social media",
        "Let me style your hair however I want",
        "Eat something without using your hands",
        "Do your best pickup line on me"
      ]
    },
    group: {
      truth: [
        "Who in this group would you want to be stranded on an island with?",
        "What's the most trouble you've ever gotten into?",
        "What's your most embarrassing dating story?",
        "Who was your first crush?",
        "What's the weirdest thing you've googled?",
        "What's your biggest regret?",
        "Who in this group do you think would survive longest in a zombie apocalypse?",
        "What's the most childish thing you still do?"
      ],
      dare: [
        "Let the group go through your search history for 1 minute",
        "Call your mom and tell her you love her",
        "Do your best impression of everyone in the group",
        "Post a story with an embarrassing caption",
        "Let someone else post on your social media",
        "Eat a spoonful of a condiment",
        "Do a cartwheel or attempt one",
        "Sing everything you say for the next 3 rounds"
      ]
    }
  },
  'hot-sauce': {
    'two-player': {
      truth: [
        "What's your biggest fantasy?",
        "What's the most attractive thing about me?",
        "What's something you've always wanted to try?",
        "What's your biggest turn-on?",
        "What's the most adventurous thing you've done?",
        "What's something you find irresistible?",
        "What's your guilty pleasure?",
        "What's the most spontaneous thing you've ever done?"
      ],
      dare: [
        "Give me a massage for 2 minutes",
        "Whisper something seductive in my ear",
        "Do a striptease to your favorite song",
        "Kiss me like it's our first kiss",
        "Blindfold me and feed me something",
        "Give me a lap dance",
        "Let me tie you up with something soft",
        "Take a shower together (if comfortable)"
      ]
    },
    group: {
      truth: [
        "What's the wildest thing you've done at a party?",
        "What's your most embarrassing drunk story?",
        "Who in this group would you hook up with?",
        "What's the craziest place you've made out?",
        "What's your biggest dating red flag?",
        "What's the most rebellious thing you've done?",
        "What's your worst hookup story?",
        "What's something you've done that your parents don't know about?"
      ],
      dare: [
        "Take a body shot off someone",
        "Make out with your hand for 10 seconds",
        "Do a sexy dance for 1 minute",
        "Let someone give you a hickey",
        "Take off an article of clothing",
        "Give someone a lap dance",
        "Kiss the person to your left",
        "Let the group ask you anything for 2 minutes"
      ]
    }
  },
  kinky: {
    'two-player': {
      truth: [
        "What's your wildest sexual fantasy?",
        "What's something you want to try in bed?",
        "What's your favorite position?",
        "What turns you on the most about me?",
        "What's your biggest kink?",
        "What's the naughtiest thing you've ever done?",
        "What's your favorite part of my body?",
        "What's something you've never told anyone?"
      ],
      dare: [
        "Show me your favorite way to touch yourself",
        "Let me undress you slowly",
        "Give me a full body massage",
        "Recreate your favorite scene from a movie",
        "Let me blindfold you for 5 minutes",
        "Use ice cubes on each other",
        "Take turns being dominant",
        "Try a new position right now"
      ]
    },
    group: {
      truth: [
        "What's the kinkiest thing you've ever done?",
        "What's your most embarrassing sexual experience?",
        "Who has the best body in this group?",
        "What's your favorite adult movie genre?",
        "What's the weirdest place you've had sex?",
        "What's your biggest sexual regret?",
        "What's something you're curious about trying?",
        "Who would you want to have a threesome with?"
      ],
      dare: [
        "Give someone a sensual massage",
        "Do a strip tease for the group",
        "Kiss someone passionately",
        "Let someone spank you",
        "Remove three articles of clothing",
        "Give someone a hickey",
        "Let the group tie you up",
        "Make out with two people"
      ]
    }
  }
};

export class GameLogic {
  private usedQuestions: Set<string> = new Set();

  generateQuestion(difficulty: DifficultyLevel, mode: PlayerMode, type: QuestionType): Question {
    const pool = questionPools[difficulty][mode][type];
    const availableQuestions = pool.filter(q => !this.usedQuestions.has(q));
    
    // If all questions used, reset the pool
    if (availableQuestions.length === 0) {
      this.usedQuestions.clear();
      availableQuestions.push(...pool);
    }

    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    const selectedQuestion = availableQuestions[randomIndex];
    this.usedQuestions.add(selectedQuestion);

    return {
      id: Date.now().toString(),
      type,
      text: selectedQuestion,
      difficulty,
      mode
    };
  }

  resetUsedQuestions() {
    this.usedQuestions.clear();
  }
}