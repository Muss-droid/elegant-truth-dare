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

// Expanded question pools with more naughty, sexy, and non-repetitive content
const questionPools: Record<DifficultyLevel, Record<PlayerMode, Record<QuestionType, string[]>>> = {
  beginner: {
    'two-player': {
      truth: [
        "What's the most romantic thing you've ever fantasized about doing with me?",
        "Have you ever had a dream about me? What happened?",
        "What's your favorite physical feature of mine?",
        "What's the most daring thing you'd want to try with me?",
        "Do you prefer lights on or off?",
        "What's your favorite way to be kissed?",
        "Have you ever thought about me in a romantic way before we got together?",
        "What's the most attractive outfit you've seen me wear?",
        "What's your biggest turn-on when it comes to romance?",
        "If we could go anywhere for a romantic getaway, where would it be?",
        "What's something innocent that secretly turns you on?",
        "Have you ever fantasized about someone while being with someone else?",
        "What's the sexiest thing someone has ever said to you?",
        "Do you prefer being dominant or submissive?",
        "What's your favorite body part on yourself?",
        "Have you ever sent a flirty text to the wrong person?",
        "What's the most romantic gesture someone has done for you?",
        "Do you like being teased or do you prefer directness?"
      ],
      dare: [
        "Give me a slow, sensual kiss on the neck",
        "Whisper your deepest desire in my ear",
        "Give me a 2-minute shoulder and neck massage",
        "Slow dance with me for one song",
        "Feed me something delicious with your fingers",
        "Let me choose an outfit for you to wear",
        "Give me three compliments about my body",
        "Trace your finger along my arm slowly",
        "Let me style your hair however I want",
        "Give me a foot massage for 3 minutes",
        "Recreate our first kiss",
        "Let me put lipstick on you and kiss your cheek",
        "Do your sexiest walk across the room",
        "Let me blindfold you for 2 minutes",
        "Give me a passionate hug for 30 seconds",
        "Whisper something seductive while looking into my eyes",
        "Let me feed you with my eyes closed",
        "Show me your best flirty smile and hold it"
      ]
    },
    group: {
      truth: [
        "What's the most embarrassing thing that's happened to you on a date?",
        "Have you ever had a crush on someone in this room?",
        "What's the most attractive quality in a person?",
        "What's your guilty pleasure when it comes to romance?",
        "Have you ever fantasized about someone you shouldn't have?",
        "What's the most romantic movie scene that turns you on?",
        "What's your biggest dating red flag?",
        "Have you ever been caught doing something intimate?",
        "What's the sexiest accent to you?",
        "What's your go-to move when flirting?",
        "Have you ever had a romantic dream about someone here?",
        "What's the most daring place you've kissed someone?",
        "What's your biggest turn-on in a first date?",
        "Have you ever sent a risky photo?",
        "What's the most romantic thing you've ever done?",
        "Do you prefer morning intimacy or night time?",
        "What's your favorite romantic song?",
        "Have you ever made out in public?"
      ],
      dare: [
        "Give someone a compliment about their appearance",
        "Do your best seductive dance move",
        "Let someone give you a 1-minute hand massage",
        "Whisper something flirty to the person on your left",
        "Give your best pick-up line to someone",
        "Let the group choose a romantic song for you to slow dance to alone",
        "Describe your ideal date night in detail",
        "Give someone a hug that lasts 20 seconds",
        "Do your sexiest pose for a photo",
        "Let someone mess up your hair",
        "Serenade someone with a love song",
        "Give someone a compliment in a foreign accent",
        "Do your best impression of a romantic movie scene",
        "Let someone draw a heart on your hand",
        "Describe what you find attractive about each person here",
        "Show everyone your best flirty text message",
        "Let someone feed you a snack",
        "Do your best model walk"
      ]
    }
  },
  mild: {
    'two-player': {
      truth: [
        "What's your wildest fantasy involving me?",
        "What part of my body do you think about most?",
        "Have you ever touched yourself thinking about me?",
        "What's the naughtiest thing you want to do to me right now?",
        "What's your favorite position and why?",
        "Do you prefer rough or gentle intimacy?",
        "What's the sexiest thing I've ever done?",
        "Have you ever wanted to rip my clothes off?",
        "What's your biggest sexual fantasy?",
        "Where on my body do you most want to kiss right now?",
        "What's the dirtiest thought you've had about me today?",
        "Do you like it when I talk dirty?",
        "What's something you've always wanted to try in bed?",
        "What turns you on the most about me physically?",
        "Have you ever fantasized about doing it in a public place with me?",
        "What's your favorite thing about our intimate moments?",
        "Do you prefer to give or receive pleasure?",
        "What's the most adventurous place you'd want to be intimate with me?",
        "What's something I do that drives you absolutely wild?",
        "Have you ever had a wet dream about me?"
      ],
      dare: [
        "Kiss me passionately for 30 seconds",
        "Give me a sensual massage for 5 minutes",
        "Let me undress you slowly (one item)",
        "Whisper your dirtiest fantasy in my ear",
        "Give me a lap dance to your favorite song",
        "Let me kiss you anywhere I want for 1 minute",
        "Show me your sexiest dance moves",
        "Let me trace my fingers along your body",
        "Give me a hickey somewhere hidden",
        "Let me blindfold you and touch you for 2 minutes",
        "Kiss me in three different places",
        "Let me take a sexy photo of you",
        "Give me a body shot",
        "Let me massage you with oil for 3 minutes",
        "Show me how you like to be touched",
        "Let me choose where to kiss you next",
        "Recreate your favorite intimate moment with me",
        "Let me undress you with my teeth (one item)",
        "Give me a striptease to one song",
        "Let me tie your hands with something soft for 2 minutes"
      ]
    },
    group: {
      truth: [
        "What's the kinkiest thing you've ever done?",
        "Have you ever had a one-night stand?",
        "What's your body count?",
        "Have you ever been walked in on during intimate moments?",
        "What's the most public place you've done it?",
        "Have you ever had a threesome or wanted to?",
        "What's your favorite adult movie category?",
        "Have you ever sent nudes to someone?",
        "What's the longest you've gone without intimacy?",
        "Have you ever hooked up with someone you just met?",
        "What's your most embarrassing intimate moment?",
        "Have you ever done it in a car?",
        "What's the wildest place you've made out?",
        "Have you ever been caught by your parents?",
        "What's your favorite toy to use?",
        "Have you ever had phone or video intimacy?",
        "What's the most partners you've had in one day?",
        "Have you ever hooked up with an ex?",
        "What's your guilty pleasure fantasy?",
        "Have you ever done it at work or school?"
      ],
      dare: [
        "Give someone a lap dance for 30 seconds",
        "Let someone give you a hickey",
        "Kiss the person to your right passionately",
        "Remove an article of clothing",
        "Let someone massage your thighs for 1 minute",
        "Give your best bedroom eyes to someone",
        "Let the group ask you any question for 2 minutes",
        "Show everyone your sexiest photo on your phone",
        "Let someone spank you (playfully)",
        "Do a sexy striptease for 1 minute",
        "Let someone kiss your neck",
        "Give someone a sensual back massage",
        "Let the group choose two people to kiss",
        "Show everyone your best make-out technique on your hand",
        "Let someone unbutton/unzip one item of clothing",
        "Give your best dirty talk example",
        "Let someone run an ice cube on your skin",
        "Do your best impression of being in bed",
        "Let two people give you a massage at once",
        "Show everyone your O-face"
      ]
    }
  },
  'hot-sauce': {
    'two-player': {
      truth: [
        "What's the dirtiest thing you want me to do to you right now?",
        "Have you ever fantasized about tying me up or being tied up by me?",
        "What's your favorite way to be pleasured?",
        "Do you like it rough or slow and sensual?",
        "What's the kinkiest thing you've ever done with someone?",
        "Have you ever watched adult content and thought of me?",
        "What's your favorite part of foreplay?",
        "Do you prefer to be dominated or to dominate?",
        "What's something you've always wanted to try but were too shy to ask?",
        "What's your biggest turn-on during intimacy?",
        "Have you ever wanted to record us together?",
        "What's the most intense orgasm you've ever had?",
        "Do you like dirty talk? What's your favorite phrase?",
        "What's your favorite way to be teased?",
        "Have you ever had multiple orgasms? How many?",
        "What's the longest you've ever gone during intimacy?",
        "Do you like using toys? Which one is your favorite?",
        "What's your favorite place on your body to be kissed?",
        "Have you ever fantasized about doing it in front of someone?",
        "What's the most adventurous thing you'd want to try with me tonight?",
        "Do you prefer eye contact or not during intimate moments?",
        "What's your favorite way to finish?",
        "Have you ever role-played? What scenario turns you on most?",
        "What's something I do in bed that makes you lose control?"
      ],
      dare: [
        "Take off two pieces of clothing",
        "Give me oral pleasure for 2 minutes (simulated with kissing)",
        "Let me pleasure you however I want for 3 minutes",
        "Show me how you touch yourself",
        "Let me tie you up and tease you for 5 minutes",
        "Give me a full body massage with your tongue",
        "Let me take control completely for the next 10 minutes",
        "Show me your favorite position",
        "Let me blindfold you and do whatever I want for 3 minutes",
        "Give me a striptease and lap dance",
        "Let me use ice on your body",
        "Show me where you like to be touched most",
        "Let me spank you 10 times",
        "Give me your best dirty talk for 2 minutes",
        "Let me pleasure you with my hands for 5 minutes",
        "Show me how you like to be kissed all over",
        "Let me undress you completely with my mouth",
        "Give me a sensual body-to-body massage",
        "Let me dominate you for the next round",
        "Show me your wildest move in bed",
        "Let me tease you until you beg",
        "Give me your best oral technique demonstration",
        "Let me explore your body for 5 minutes",
        "Show me how you want to be taken tonight"
      ]
    },
    group: {
      truth: [
        "What's the kinkiest fantasy you've never told anyone?",
        "Have you ever been to a sex club or swingers party?",
        "What's your favorite position and why?",
        "Have you ever had sex with more than one person at once?",
        "What's the most taboo thing you've fantasized about?",
        "Have you ever used food during sex?",
        "What's your favorite toy and how do you use it?",
        "Have you ever done it in front of other people?",
        "What's the most orgasms you've had in one session?",
        "Have you ever been dominated or dominated someone?",
        "What's your favorite type of foreplay?",
        "Have you ever had sex with someone you met online?",
        "What's the wildest place you've had an orgasm?",
        "Have you ever been to an adult theater?",
        "What's your favorite adult film scenario?",
        "Have you ever role-played? What was the scenario?",
        "What's the most adventurous thing you've done in bed?",
        "Have you ever had a friends-with-benefits situation?",
        "What's your favorite way to be pleasured orally?",
        "Have you ever fantasized about someone in this room?",
        "What's the longest session you've ever had?",
        "Have you ever tried bondage or BDSM?",
        "What's your favorite dirty talk phrase?",
        "Have you ever had sex in a public bathroom?"
      ],
      dare: [
        "Give someone a 2-minute sensual massage",
        "Let someone give you a hickey on your neck",
        "Kiss someone passionately for 1 minute",
        "Remove three articles of clothing",
        "Give someone a lap dance for a full song",
        "Let two people massage you at once",
        "Show everyone your best bedroom move",
        "Let someone spank you 5 times",
        "Give your best dirty talk to someone",
        "Let the group tie you up for 2 minutes",
        "Make out with two people (one after another)",
        "Let someone run ice cubes on your body",
        "Give someone oral pleasure (simulated)",
        "Show everyone your O-face",
        "Let someone undress you (one item)",
        "Give a body shot to someone",
        "Let someone kiss you anywhere they want",
        "Show your best striptease moves",
        "Let someone blindfold you and touch you",
        "Give someone your best kiss technique",
        "Let the group choose your next dare",
        "Show everyone your sexiest dance",
        "Let someone massage your inner thighs",
        "Demonstrate your favorite position"
      ]
    }
  },
  kinky: {
    'two-player': {
      truth: [
        "What's your deepest, darkest sexual fantasy that you've never shared?",
        "Have you ever wanted to be completely dominated and used by me?",
        "What's the most degrading thing you'd let me do to you?",
        "Do you fantasize about being watched while we have sex?",
        "What's your favorite way to be punished?",
        "Have you ever wanted to be tied up and edged for hours?",
        "What's the dirtiest role-play scenario you want to try?",
        "Do you like pain mixed with pleasure? How much?",
        "Have you ever fantasized about being shared with someone else?",
        "What's your favorite way to be used sexually?",
        "Do you want to be my submissive or have me as yours?",
        "What's the most extreme thing you'd try with me?",
        "Have you ever wanted to be blindfolded and used by multiple people?",
        "What's your favorite type of restraint?",
        "Do you like being called dirty names during sex?",
        "Have you ever fantasized about public humiliation?",
        "What's the longest you'd want to be teased without release?",
        "Do you prefer rough, primal sex or slow domination?",
        "Have you ever wanted to be recorded during our most intimate moments?",
        "What's your favorite taboo fantasy?",
        "Do you like the idea of being owned completely?",
        "What's the most submissive thing you'd do for me?",
        "Have you ever fantasized about being used as a sex toy?",
        "What's your safe word and have you ever needed to use it?",
        "Do you want to explore your limits with me tonight?"
      ],
      dare: [
        "Strip completely naked right now",
        "Let me tie you up and edge you for 10 minutes",
        "Beg me to pleasure you",
        "Let me dominate you completely for the next 15 minutes",
        "Show me how you pleasure yourself to completion",
        "Let me spank you until you're red",
        "Wear a collar and leash for the rest of the game",
        "Let me use you however I want for 10 minutes",
        "Get on your knees and worship my body",
        "Let me blindfold and restrain you",
        "Give me oral pleasure until I say stop",
        "Let me mark you with hickeys all over",
        "Assume your favorite submissive position",
        "Let me tease you with ice and heat",
        "Beg me for permission to finish",
        "Let me take explicit photos of you",
        "Show me your most vulnerable position",
        "Let me use toys on you while you're restrained",
        "Crawl to me on all fours",
        "Let me edge you three times without release",
        "Submit to me completely for the next hour",
        "Let me use you for my pleasure only",
        "Show me how much you can take",
        "Let me push your limits tonight",
        "Prove your devotion to me"
      ]
    },
    group: {
      truth: [
        "What's the most people you've been intimate with at once?",
        "Have you ever participated in an orgy?",
        "What's your most extreme sexual experience?",
        "Have you ever been to a BDSM dungeon?",
        "What's your favorite fetish that most people don't know about?",
        "Have you ever been in a master/slave relationship?",
        "What's the most degrading thing you've done sexually?",
        "Have you ever been paid for sexual favors?",
        "What's your experience with group sex?",
        "Have you ever been to a sex party?",
        "What's the most extreme pain/pleasure you've experienced?",
        "Have you ever been collared or collared someone?",
        "What's your favorite taboo scenario?",
        "Have you ever been filmed during sex?",
        "What's the most submissive you've ever been?",
        "Have you ever been dominated by multiple people?",
        "What's your experience with exhibitionism?",
        "Have you ever been in a polyamorous relationship?",
        "What's the most extreme toy you've used?",
        "Have you ever been to a fetish club?",
        "What's your darkest sexual secret?",
        "Have you ever explored your bisexual side?",
        "What's the most public place you've had sex?",
        "Have you ever been part of a sex cult or club?",
        "What's your most shameful turn-on?"
      ],
      dare: [
        "Strip down to your underwear",
        "Let two people give you a sensual massage",
        "Make out with someone for 2 minutes",
        "Let someone tie your hands behind your back",
        "Give someone a lap dance while others watch",
        "Let the group spank you (one each)",
        "Remove all your clothes for the next 3 rounds",
        "Let someone dominate you for 5 minutes",
        "Kiss three different people passionately",
        "Let someone give you a hickey wherever they want",
        "Show everyone how you masturbate",
        "Let two people undress you together",
        "Be blindfolded and let people touch you",
        "Give oral pleasure simulation to someone",
        "Let someone use ice on your naked body",
        "Assume a submissive position for 5 minutes",
        "Let the group take turns kissing you",
        "Show your best orgasm face",
        "Let someone spank you 10 times",
        "Give a striptease for the entire group",
        "Let someone collar you for the rest of the game",
        "Be the group's servant for 10 minutes",
        "Let people write on your body",
        "Show everyone your most intimate piercing/tattoo",
        "Let the group decide your next three dares"
      ]
    }
  }
};

export class GameLogic {
  private usedQuestions: Map<string, Set<string>> = new Map();

  private getQuestionKey(difficulty: DifficultyLevel, mode: PlayerMode, type: QuestionType): string {
    return `${difficulty}-${mode}-${type}`;
  }

  generateQuestion(difficulty: DifficultyLevel, mode: PlayerMode, type: QuestionType): Question {
    const key = this.getQuestionKey(difficulty, mode, type);
    
    if (!this.usedQuestions.has(key)) {
      this.usedQuestions.set(key, new Set());
    }

    const usedSet = this.usedQuestions.get(key)!;
    const pool = questionPools[difficulty][mode][type];
    const availableQuestions = pool.filter(q => !usedSet.has(q));
    
    // If all questions used, reset only this specific pool
    if (availableQuestions.length === 0) {
      usedSet.clear();
      availableQuestions.push(...pool);
    }

    // Randomly select from available questions
    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    const selectedQuestion = availableQuestions[randomIndex];
    usedSet.add(selectedQuestion);

    return {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type,
      text: selectedQuestion,
      difficulty,
      mode
    };
  }

  resetUsedQuestions() {
    this.usedQuestions.clear();
  }

  getPoolSize(difficulty: DifficultyLevel, mode: PlayerMode, type: QuestionType): number {
    return questionPools[difficulty][mode][type].length;
  }

  getTotalQuestions(): number {
    let total = 0;
    Object.values(questionPools).forEach(difficultyPool => {
      Object.values(difficultyPool).forEach(modePool => {
        Object.values(modePool).forEach(typePool => {
          total += typePool.length;
        });
      });
    });
    return total;
  }
}