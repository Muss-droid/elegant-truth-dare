import { AIQuestionGenerator } from './aiQuestionGenerator';

export type DifficultyLevel = 'beginner' | 'mild' | 'hot-sauce' | 'kinky';
export type PlayerMode = 'two-player' | 'group';
export type QuestionType = 'truth' | 'dare';

export interface Question {
  id: string;
  type: QuestionType;
  text: string;
  difficulty: DifficultyLevel;
  mode: PlayerMode;
  isAIGenerated?: boolean;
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
        "Describe in explicit detail what you want me to do to your pussy/cock right now",
        "Have you ever fantasized about me fucking you so hard you can't walk?",
        "What's your favorite way to cum - from oral, penetration, or being fingered?",
        "Do you want me to choke you while I'm pounding you?",
        "What's the dirtiest thing you've masturbated to while thinking of me?",
        "Have you ever wanted me to cum inside you without protection?",
        "What's your favorite dirty name to be called during sex - slut, whore, or something else?",
        "Do you fantasize about me fucking your ass?",
        "What's the most intense orgasm you've had - describe every detail of how your body felt",
        "Have you ever wanted to be my personal fuck toy?",
        "Do you like having your nipples bitten hard while being fucked?",
        "What's your favorite way to suck cock/eat pussy - slow and teasing or fast and sloppy?",
        "Have you ever wanted me to use you just for my pleasure without caring if you cum?",
        "What's the wettest/hardest you've ever been for me?",
        "Do you fantasize about tasting my cum/pussy juices?",
        "Have you ever wanted to be bent over and fucked in front of a mirror?",
        "What's your favorite hole to be fucked in?",
        "Do you like having your hair pulled while being taken from behind?",
        "Have you ever wanted to 69 with me until we both cum in each other's mouths?",
        "What's the most degrading sexual act you'd let me do to you?",
        "Do you want me to make you squirt/cum multiple times in one session?",
        "Have you fantasized about me using toys on you while fucking you at the same time?",
        "What's your favorite position to get absolutely railed in?",
        "Do you like being spanked hard enough to leave marks?"
      ],
      dare: [
        "Strip completely naked and let me admire your body for 2 minutes",
        "Get on your knees and show me how you'd suck my cock/eat my pussy",
        "Let me finger/stroke you until you're dripping wet/rock hard",
        "Bend over and spread your ass cheeks for me",
        "Show me exactly how you masturbate - don't stop until I tell you to",
        "Let me spank your ass 20 times as hard as I want",
        "Suck on my fingers while maintaining eye contact",
        "Let me tie your hands and tease your most sensitive spots for 5 minutes",
        "Get on all fours and beg me to fuck you",
        "Let me leave hickeys all over your neck, chest, and thighs",
        "Show me your favorite position by demonstrating it naked",
        "Let me take explicit photos of you in your most vulnerable positions",
        "Grind on my lap until you're moaning",
        "Let me use ice cubes on your nipples and between your legs",
        "Give me a naked lap dance and striptease",
        "Let me eat you out/suck you off for as long as I want",
        "Show me how deep you can take my fingers in your mouth",
        "Let me blindfold you and touch you anywhere I want for 10 minutes",
        "Spread your legs wide and let me watch you play with yourself",
        "Let me edge you three times without letting you cum",
        "Show me how you want to be fucked by riding my hand/leg",
        "Let me cover your body in oil and massage every inch",
        "Get naked and assume your most submissive position",
        "Let me use my tongue anywhere on your body for 5 minutes"
      ]
    },
    group: {
      truth: [
        "What's the sluttiest thing you've ever done at a party?",
        "Have you ever fucked someone in this room or wanted to?",
        "What's your favorite way to cum - describe it explicitly",
        "Have you ever been gangbanged or fantasized about it?",
        "What's the kinkiest sex toy you own and how do you use it?",
        "Have you ever had sex with multiple people watching?",
        "What's your body count and who was the best fuck?",
        "Have you ever done anal? Did you love it or hate it?",
        "What's the most public place you've had sex or given head?",
        "Have you ever been in a threesome? Who did you focus on more?",
        "What's your favorite porn category to masturbate to?",
        "Have you ever swallowed or let someone cum inside you?",
        "What's the dirtiest text message you've ever sent?",
        "Have you ever been to an orgy or sex party?",
        "What's your favorite position to get fucked in?",
        "Have you ever cheated on someone for better sex?",
        "What's the most orgasms you've had in one day?",
        "Have you ever had sex with someone you just met that night?",
        "What's your experience with BDSM - have you been tied up, spanked, or dominated?",
        "Have you ever made a sex tape or sent nudes?",
        "What's the biggest cock/tightest pussy you've experienced?",
        "Have you ever fantasized about someone in this room while masturbating?",
        "What's the longest you've gone in one sex session?",
        "Have you ever done it raw with someone you barely knew?"
      ],
      dare: [
        "Remove three pieces of clothing right now",
        "Give someone a lap dance for a full minute",
        "Let someone give you a hickey on your neck",
        "Make out with someone for 2 minutes with tongue",
        "Let two people massage your body at the same time",
        "Show everyone your best orgasm face and moan",
        "Let someone spank you 10 times in front of everyone",
        "Strip down to your underwear for the next 3 rounds",
        "Give someone your best dirty talk for 1 minute",
        "Let someone run ice cubes on your bare skin",
        "Show everyone how you like to be touched intimately",
        "Let the group take turns giving you 10-second kisses",
        "Demonstrate your favorite sex position with someone",
        "Let someone blindfold you and touch you for 2 minutes",
        "Give someone a body shot off your body",
        "Show everyone your sexiest dance moves while stripping",
        "Let someone massage your inner thighs for 2 minutes",
        "Make out with two different people back-to-back",
        "Let someone unzip/unbutton your clothes with their teeth",
        "Show everyone your best blowjob/pussy eating technique on your fingers",
        "Let the group vote on where someone can kiss you",
        "Grind on someone's lap for 30 seconds",
        "Let someone give you a sensual full-body massage",
        "Strip completely and pose for a sexy group photo"
      ]
    }
  },
  kinky: {
    'two-player': {
      truth: [
        "Do you fantasize about me fucking your throat until you gag and tears run down your face?",
        "Have you ever wanted me to tie you up, blindfold you, and use you like a sex doll?",
        "What's your deepest rape fantasy - do you want to be taken forcefully or be the one taking?",
        "Do you want me to choke you unconscious while I'm cumming inside you?",
        "Have you fantasized about being my personal cum dump - available whenever I want?",
        "What's the most degrading thing you'd let me do - piss on you, spit in your mouth, or slap you?",
        "Do you want to be gang-banged while I watch and direct?",
        "Have you ever wanted to be my slave - collared, leashed, and trained to serve?",
        "What's your darkest breeding fantasy - do you want me to cum inside you repeatedly until you're pregnant?",
        "Do you fantasize about being shared with my friends as a party favor?",
        "Have you ever wanted to be recorded while being fucked and humiliated?",
        "What's the most extreme pain you'd take for sexual pleasure - whipping, caning, or needle play?",
        "Do you want to be kept as a sex pet - caged when not in use?",
        "Have you fantasized about being fucked by strangers while blindfolded?",
        "What's your ultimate submission fantasy - being auctioned, rented out, or publicly used?",
        "Do you want me to fuck every hole at once with toys and my cock?",
        "Have you ever wanted to be edged for hours until you're begging and crying?",
        "What's your darkest incest or taboo fantasy?",
        "Do you fantasize about being drugged and used while unconscious?",
        "Have you wanted to be fisted, double penetrated, or stretched beyond your limits?",
        "What's the most extreme public humiliation you'd endure - naked in public or fucked in front of strangers?",
        "Do you want to be my toilet slave - drinking my piss and eating my ass?",
        "Have you fantasized about being branded, tattooed, or permanently marked as mine?",
        "What's your darkest non-consent fantasy that you'd never admit to anyone else?"
      ],
      dare: [
        "Strip naked, get on your knees, and beg me to use you like the slut you are",
        "Let me fuck your throat until you're gagging and drooling",
        "Spread your legs wide and let me finger/stroke you roughly until you cum",
        "Let me tie you up completely - wrists, ankles, and blindfold - then use you however I want",
        "Crawl to me on all fours with a collar and leash, then worship my body",
        "Let me spank your ass and pussy/balls until they're red and swollen",
        "Show me how you'd ride my cock/face - don't stop until you cum",
        "Let me choke you while fingering/stroking you to orgasm",
        "Get completely naked and let me take explicit photos in degrading positions",
        "Let me edge you 5 times - you're not allowed to cum until I give permission",
        "Suck my fingers while I finger your ass at the same time",
        "Let me use clothespins or clamps on your nipples and pussy/balls",
        "Bend over and let me fuck you with the biggest toy we have",
        "Let me write degrading words all over your naked body",
        "Show me how you'd pleasure yourself with three fingers/a large toy",
        "Let me cum on your face and make you lick it off",
        "Get on all fours and let me fuck you from behind while pulling your hair",
        "Let me tie you spread-eagle to the bed and tease you for 15 minutes",
        "Show me your gape after I've stretched your holes",
        "Let me piss on you in the shower while you masturbate",
        "Wear a butt plug for the rest of the game and show me it's in",
        "Let me fist you or use my whole hand inside you",
        "Get naked and assume the most degrading position you can think of",
        "Let me use you as furniture - sit on your face or use you as a footrest while you stay still"
      ]
    },
    group: {
      truth: [
        "Have you ever been in an orgy? Describe the dirtiest thing that happened",
        "What's your experience with gang-bangs - giving or receiving?",
        "Have you ever been to a sex club, dungeon, or fetish party?",
        "What's the most people you've fucked in one night?",
        "Have you ever been a dom/domme or sub in a BDSM relationship?",
        "What's your darkest sexual fantasy involving multiple people?",
        "Have you ever been paid for sex or paid someone else?",
        "What's the most extreme thing you've done at a sex party?",
        "Have you ever been fisted or fisted someone else?",
        "What's your experience with watersports, scat, or other extreme fetishes?",
        "Have you ever been in a master/slave or owner/pet relationship?",
        "What's the most degrading sexual act you've performed or received?",
        "Have you ever been collared, branded, or marked as someone's property?",
        "What's your experience with public sex or exhibitionism?",
        "Have you ever been in a cuckold/cuckquean situation?",
        "What's the most taboo thing you've masturbated to?",
        "Have you ever been to a glory hole or used one?",
        "What's your experience with age play, pet play, or other role-play?",
        "Have you ever had sex with someone of the same gender in this room?",
        "What's the most extreme pain you've experienced during sex?",
        "Have you ever been gang-banged by strangers?",
        "What's your darkest rape or non-consent fantasy?",
        "Have you ever been filmed during extreme sexual acts?",
        "What's the most people who have cum inside/on you in one session?"
      ],
      dare: [
        "Strip completely naked for the rest of the game",
        "Let two people take turns making out with you for 2 minutes each",
        "Give someone oral sex simulation for 1 minute in front of everyone",
        "Let the group tie you up and take turns touching you",
        "Remove all clothes and let everyone spank you once",
        "Make out with three different people passionately",
        "Let someone give you a hickey on your inner thigh",
        "Show everyone how you masturbate - actually do it for 2 minutes",
        "Let two people give you a sensual massage while you're naked",
        "Demonstrate your favorite sex position with someone in detail",
        "Let the group vote on who gets to dominate you for 5 minutes",
        "Strip and pose for explicit photos that the group can keep",
        "Let someone finger/stroke you under a blanket while you talk normally",
        "Give a naked lap dance to three different people",
        "Let the group take turns kissing your body wherever they want",
        "Show everyone your O-face while someone touches you",
        "Let someone use ice cubes on your naked body for 3 minutes",
        "Get on your knees and let people take turns face-fucking you (simulated)",
        "Let the group write dirty words on your naked body",
        "Wear a collar and leash while crawling to each person",
        "Let two people undress you together slowly",
        "Show everyone your most extreme sex toy and demonstrate how you use it",
        "Let someone spank you 20 times in front of everyone",
        "Be the group's sex toy - let them pose you however they want for photos"
      ]
    }
  }
};

export class GameLogic {
  private usedQuestions: Map<string, Set<string>> = new Map();
  private aiGenerator: AIQuestionGenerator;
  private aiQuestionPools: Map<string, string[]> = new Map();
  private isGeneratingAI: Map<string, boolean> = new Map();

  constructor() {
    this.aiGenerator = new AIQuestionGenerator();
  }

  private getQuestionKey(difficulty: DifficultyLevel, mode: PlayerMode, type: QuestionType): string {
    return `${difficulty}-${mode}-${type}`;
  }

  private async ensureAIQuestionsAvailable(difficulty: DifficultyLevel, mode: PlayerMode, type: QuestionType): Promise<void> {
    const key = this.getQuestionKey(difficulty, mode, type);
    
    // Check if we're already generating
    if (this.isGeneratingAI.get(key)) {
      return;
    }

    // Check if we need more AI questions
    const aiPool = this.aiQuestionPools.get(key) || [];
    const usedSet = this.usedQuestions.get(key) || new Set();
    const availableAI = aiPool.filter(q => !usedSet.has(q));

    // Generate more if we're running low (less than 5 available)
    if (availableAI.length < 5) {
      this.isGeneratingAI.set(key, true);
      
      try {
        const newQuestions = await this.aiGenerator.generateQuestions({
          difficulty,
          mode,
          type,
          count: 20 // Generate 20 at a time
        });

        // Add new questions to the pool
        const currentPool = this.aiQuestionPools.get(key) || [];
        this.aiQuestionPools.set(key, [...currentPool, ...newQuestions]);
      } catch (error) {
        console.error('Failed to generate AI questions:', error);
      } finally {
        this.isGeneratingAI.set(key, false);
      }
    }
  }

  async generateQuestion(difficulty: DifficultyLevel, mode: PlayerMode, type: QuestionType): Promise<Question> {
    const key = this.getQuestionKey(difficulty, mode, type);
    
    if (!this.usedQuestions.has(key)) {
      this.usedQuestions.set(key, new Set());
    }

    const usedSet = this.usedQuestions.get(key)!;
    const staticPool = questionPools[difficulty][mode][type];
    const aiPool = this.aiQuestionPools.get(key) || [];
    
    // Combine static and AI pools
    const combinedPool = [...staticPool, ...aiPool];
    const availableQuestions = combinedPool.filter(q => !usedSet.has(q));
    
    // If running low on questions, trigger AI generation for next time
    if (availableQuestions.length < 10) {
      this.ensureAIQuestionsAvailable(difficulty, mode, type).catch(console.error);
    }

    // If all questions used, reset the pool
    if (availableQuestions.length === 0) {
      usedSet.clear();
      availableQuestions.push(...combinedPool);
    }

    // Randomly select from available questions
    const randomIndex = Math.floor(Math.random() * availableQuestions.length);
    const selectedQuestion = availableQuestions[randomIndex];
    usedSet.add(selectedQuestion);

    const isAIGenerated = !staticPool.includes(selectedQuestion);

    return {
      id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      type,
      text: selectedQuestion,
      difficulty,
      mode,
      isAIGenerated
    };
  }

  resetUsedQuestions() {
    this.usedQuestions.clear();
  }

  getPoolSize(difficulty: DifficultyLevel, mode: PlayerMode, type: QuestionType): number {
    const key = this.getQuestionKey(difficulty, mode, type);
    const staticSize = questionPools[difficulty][mode][type].length;
    const aiSize = (this.aiQuestionPools.get(key) || []).length;
    return staticSize + aiSize;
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
    
    // Add AI generated questions
    this.aiQuestionPools.forEach(pool => {
      total += pool.length;
    });
    
    return total;
  }
}