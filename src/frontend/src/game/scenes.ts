export interface SceneChoice {
  text: string;
  nextStage?: string;
  tags?: string[];
}

export interface Scene {
  id: string;
  stage: string;
  title: string;
  text: string;
  choices: SceneChoice[];
  condition?: (history: string[]) => boolean;
}

export const SCENES: Scene[] = [
  // Childhood scenes
  {
    id: 'childhood-1',
    stage: 'Childhood',
    title: 'Early Years',
    text: 'You are a young child, full of curiosity and wonder. Your parents notice you have a natural talent for learning. How do you spend most of your free time?',
    choices: [
      { text: 'Reading books and studying', tags: ['studious', 'intellectual'] },
      { text: 'Playing sports and being active', tags: ['athletic', 'energetic'] },
      { text: 'Drawing and creating art', tags: ['creative', 'artistic'] },
      { text: 'Playing with friends', tags: ['social', 'friendly'] },
    ],
  },
  {
    id: 'childhood-2',
    stage: 'Childhood',
    title: 'School Days',
    text: 'At school, you face your first big challenge. A difficult test is coming up, and you need to decide how to prepare.',
    choices: [
      { text: 'Study hard every day', tags: ['disciplined', 'hardworking'] },
      { text: 'Study with friends in a group', tags: ['collaborative', 'social'] },
      { text: 'Wing it and trust your instincts', tags: ['confident', 'spontaneous'] },
      { text: 'Ask the teacher for extra help', tags: ['proactive', 'humble'] },
    ],
  },
  {
    id: 'childhood-3',
    stage: 'Childhood',
    title: 'A Difficult Choice',
    text: 'Your best friend is being bullied at school. You witness it happening during recess. What do you do?',
    choices: [
      { text: 'Stand up to the bully directly', tags: ['brave', 'protective'] },
      { text: 'Tell a teacher immediately', tags: ['responsible', 'wise'] },
      { text: 'Comfort your friend afterwards', tags: ['empathetic', 'supportive'] },
      { text: 'Gather other friends to help', tags: ['strategic', 'leader'], nextStage: 'Teen' },
    ],
  },

  // Teen scenes
  {
    id: 'teen-1',
    stage: 'Teen',
    title: 'Teenage Years',
    text: 'You\'re now a teenager, navigating the complex world of high school. You have the opportunity to join a club or activity. Which do you choose?',
    choices: [
      { text: 'Join the debate team', tags: ['intellectual', 'argumentative'] },
      { text: 'Join the sports team', tags: ['athletic', 'competitive'] },
      { text: 'Join the drama club', tags: ['creative', 'expressive'] },
      { text: 'Start a study group', tags: ['academic', 'helpful'] },
    ],
  },
  {
    id: 'teen-2-studious',
    stage: 'Teen',
    title: 'Academic Excellence',
    text: 'Your hard work from childhood has paid off. You\'re one of the top students in your class. A prestigious summer program offers you a scholarship, but it means missing time with friends.',
    condition: (history) => history.includes('studious') || history.includes('disciplined'),
    choices: [
      { text: 'Accept the scholarship', tags: ['ambitious', 'focused'] },
      { text: 'Decline and enjoy summer with friends', tags: ['balanced', 'social'] },
      { text: 'Try to do both somehow', tags: ['optimistic', 'multitasker'] },
      { text: 'Negotiate a shorter program', tags: ['diplomatic', 'clever'] },
    ],
  },
  {
    id: 'teen-2-default',
    stage: 'Teen',
    title: 'Finding Your Path',
    text: 'You\'re trying to figure out what you want to do with your life. Your guidance counselor asks about your future plans.',
    condition: (history) => !history.includes('studious') && !history.includes('disciplined'),
    choices: [
      { text: 'Focus on getting into a good college', tags: ['ambitious', 'academic'] },
      { text: 'Explore different interests first', tags: ['curious', 'open-minded'] },
      { text: 'Consider vocational training', tags: ['practical', 'hands-on'] },
      { text: 'Take a gap year to travel', tags: ['adventurous', 'independent'] },
    ],
  },
  {
    id: 'teen-3',
    stage: 'Teen',
    title: 'First Love',
    text: 'You experience your first romantic relationship. It\'s exciting but also challenging to balance with your other responsibilities.',
    choices: [
      { text: 'Prioritize the relationship', tags: ['romantic', 'passionate'] },
      { text: 'Keep a healthy balance', tags: ['mature', 'balanced'] },
      { text: 'Focus on your goals instead', tags: ['driven', 'independent'] },
      { text: 'Take it slow and see what happens', tags: ['cautious', 'patient'], nextStage: 'Adult' },
    ],
  },

  // Adult scenes
  {
    id: 'adult-1',
    stage: 'Adult',
    title: 'Career Beginnings',
    text: 'You\'ve started your career and are learning the ropes. Your boss offers you a challenging project that could lead to a promotion, but it requires long hours.',
    choices: [
      { text: 'Accept the challenge enthusiastically', tags: ['ambitious', 'hardworking'] },
      { text: 'Accept but set boundaries', tags: ['balanced', 'assertive'] },
      { text: 'Decline politely', tags: ['self-aware', 'cautious'] },
      { text: 'Negotiate better terms', tags: ['confident', 'strategic'] },
    ],
  },
  {
    id: 'adult-2',
    stage: 'Adult',
    title: 'Life Decisions',
    text: 'You\'re settling into adult life. Friends and family are starting to ask about your plans for the future - marriage, home ownership, and more.',
    choices: [
      { text: 'Follow the traditional path', tags: ['conventional', 'stable'] },
      { text: 'Forge your own unique path', tags: ['independent', 'unconventional'] },
      { text: 'Take things one step at a time', tags: ['patient', 'flexible'] },
      { text: 'Focus on career first', tags: ['ambitious', 'career-focused'] },
    ],
  },
  {
    id: 'adult-3',
    stage: 'Adult',
    title: 'Unexpected Opportunity',
    text: 'A former colleague contacts you about an exciting opportunity in a different city. It would mean leaving everything familiar behind.',
    choices: [
      { text: 'Take the leap', tags: ['adventurous', 'risk-taker'] },
      { text: 'Stay where you are', tags: ['loyal', 'stable'] },
      { text: 'Negotiate remote work', tags: ['creative', 'modern'] },
      { text: 'Ask for time to think', tags: ['thoughtful', 'careful'], nextStage: 'Senior' },
    ],
  },

  // Senior scenes
  {
    id: 'senior-1',
    stage: 'Senior',
    title: 'Reflection',
    text: 'You\'ve reached your senior years. Looking back on your life, you think about all the choices you\'ve made and the person you\'ve become.',
    choices: [
      { text: 'Feel proud of your accomplishments', tags: ['satisfied', 'accomplished'] },
      { text: 'Wish you had taken more risks', tags: ['reflective', 'wistful'] },
      { text: 'Feel grateful for relationships', tags: ['appreciative', 'loving'] },
      { text: 'Focus on making the most of now', tags: ['present', 'wise'] },
    ],
  },
  {
    id: 'senior-2',
    stage: 'Senior',
    title: 'Giving Back',
    text: 'You have the time and resources to give back to your community. How do you want to make an impact?',
    choices: [
      { text: 'Mentor young people', tags: ['generous', 'wise'] },
      { text: 'Volunteer for a cause', tags: ['compassionate', 'active'] },
      { text: 'Start a charitable foundation', tags: ['philanthropic', 'organized'] },
      { text: 'Write your memoirs', tags: ['reflective', 'storyteller'] },
    ],
  },
  {
    id: 'senior-3',
    stage: 'Senior',
    title: 'Life\'s Journey',
    text: 'As you look at the sunset from your favorite spot, you realize that life has been a beautiful journey full of ups and downs. What matters most to you now?',
    choices: [
      { text: 'The legacy you\'re leaving behind', tags: ['legacy-focused', 'purposeful'] },
      { text: 'The love you\'ve shared', tags: ['loving', 'connected'] },
      { text: 'The wisdom you\'ve gained', tags: ['wise', 'philosophical'] },
      { text: 'The peace you\'ve found', tags: ['content', 'serene'] },
    ],
  },
];

export function getSceneForStage(stage: string, decisionHistory: string[]): Scene {
  // Get all scenes for the current stage
  const stageScenes = SCENES.filter((scene) => scene.stage === stage);

  // Find a scene that matches conditions
  const conditionalScene = stageScenes.find(
    (scene) => scene.condition && scene.condition(decisionHistory)
  );

  if (conditionalScene) {
    return conditionalScene;
  }

  // Otherwise, return the first scene without a condition
  const defaultScene = stageScenes.find((scene) => !scene.condition);
  
  return defaultScene || stageScenes[0];
}
