export const customStyles = `
  @keyframes breathe {
    0%, 100% { transform: scale(1) translateY(0); border-radius: 45% 55% 40% 60% / 55% 45% 60% 40%; }
    50% { transform: scale(1.05, 0.95) translateY(5px); border-radius: 55% 45% 50% 50% / 45% 55% 40% 60%; }
  }
  @keyframes sleep-breathe {
    0%, 100% { transform: scale(1, 0.8) translateY(10px); border-radius: 50% 50% 40% 40% / 60% 60% 30% 30%; }
    50% { transform: scale(1.02, 0.75) translateY(12px); border-radius: 55% 45% 40% 40% / 55% 45% 30% 30%; }
  }
  @keyframes melt {
    0% { transform: scale(1) translateY(0); border-radius: 50%; }
    100% { transform: scale(1.5, 0.4) translateY(30px); border-radius: 40% 40% 10% 10% / 50% 50% 10% 10%; }
  }
  @keyframes float-up {
    0% { opacity: 1; transform: translateY(0) scale(0.8); }
    100% { opacity: 0; transform: translateY(-30px) scale(1.2); }
  }
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-5px); }
    75% { transform: translateX(5px); }
  }

  @keyframes clash-left {
    0%, 100% { left: 25%; transform: translate(-50%, -50%) scale(1); }
    40% { left: 45%; transform: translate(-50%, -50%) scale(0.8, 1.1); }
    50% { left: 48%; transform: translate(-50%, -50%) scale(0.6, 1.3); }
  }
  @keyframes clash-right {
    0%, 100% { left: 75%; transform: translate(-50%, -50%) scale(1); }
    40% { left: 55%; transform: translate(-50%, -50%) scale(0.8, 1.1); }
    50% { left: 52%; transform: translate(-50%, -50%) scale(0.6, 1.3); }
  }

  @keyframes jump-attack {
    0%, 100% { left: 75%; transform: translate(-50%, -50%) scale(1); }
    30% { left: 60%; top: 20%; transform: translate(-50%, -50%) scale(0.8, 1.2); }
    50% { left: 50%; top: 60%; transform: translate(-50%, -50%) scale(1.5, 0.5); }
  }
  @keyframes get-squished {
    0%, 40%, 100% { transform: translate(-50%, -50%) scale(1); }
    50% { transform: translate(-50%, -50%) scale(1.6, 0.3) translateY(40px); }
  }

  @keyframes stretch-attack {
    0%, 100% { left: 75%; transform: translate(-50%, -50%) scale(1); }
    40% { left: 75%; transform: translate(-50%, -50%) scale(0.5, 1.5); }
    50% { left: 50%; transform: translate(-50%, -50%) scale(3, 0.5); }
  }
  @keyframes get-slapped {
    0%, 40%, 100% { transform: translate(-50%, -50%) scale(1); }
    50% { transform: translate(-50%, -50%) scale(0.7, 1.2) rotate(-15deg); left: 40%; }
  }

  @keyframes squished-away-right {
    0% { left: 50%; transform: translate(-50%, -50%) scale(0.5, 1.5); opacity: 1; }
    100% { left: 120%; transform: translate(-50%, -50%) scale(2, 0.2) rotate(360deg); opacity: 0; }
  }
  @keyframes squished-away-left {
    0% { left: 50%; transform: translate(-50%, -50%) scale(0.5, 1.5); opacity: 1; }
    100% { left: -20%; transform: translate(-50%, -50%) scale(2, 0.2) rotate(-360deg); opacity: 0; }
  }

  .mochi-body {
    transition: all 0.5s ease-in-out;
    box-shadow: inset -10px -10px 20px rgba(0,0,0,0.1), 0 10px 20px rgba(0,0,0,0.1);
  }
  .mochi-idle { animation: breathe 4s infinite ease-in-out; }
  .mochi-sleep { animation: sleep-breathe 5s infinite ease-in-out; }
  .mochi-melt { animation: melt 1s forwards ease-in-out; }
  .mochi-shake { animation: shake 0.5s infinite; }
  .thought-bubble { animation: float-up 2s ease-out forwards; }

  .war-clash-left { animation: clash-left 2s infinite ease-in-out; }
  .war-clash-right { animation: clash-right 2s infinite ease-in-out; }
  .war-jump-attack { animation: jump-attack 2s infinite ease-in-out; }
  .war-get-squished { animation: get-squished 2s infinite ease-in-out; }
  .war-stretch-attack { animation: stretch-attack 2s infinite ease-in-out; }
  .war-get-slapped { animation: get-slapped 2s infinite ease-in-out; }

  .war-fly-right { animation: squished-away-right 1s forwards ease-out; }
  .war-fly-left { animation: squished-away-left 1s forwards ease-out; }

  .hide-scrollbar::-webkit-scrollbar { display: none; }
  .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
`;

export const INITIAL_STATS = {
  hunger: 70,
  energy: 80,
  mood: 60,
  clean: 100,
};

export const INITIAL_HIDDEN_STATS = {
  trust: 40,
  curiosity: 50,
  laziness: 40,
  fitness: 30,
};

export const INITIAL_POSITION = {
  x: 50,
  y: 50,
};

export const INITIAL_MESSAGE = '麻糬好奇地打量着这个世界。';

export const WORLD_TICK_MS = 3000;
export const ADVENTURE_DURATION_TICKS = 5;
export const TRAINING_TAP_STEP = 20;
export const TRAINING_DECAY_MS = 500;
export const INTERACTION_RESET_MS = 2500;
export const CLEANING_RESET_MS = 2000;
export const TRAINING_SUCCESS_DELAY_MS = 3000;
export const TRAINING_FAIL_DELAY_MS = 3500;
export const WAR_INTRO_DELAY_MS = 2500;
export const WAR_FIGHT_DELAY_MS = 4000;
export const WAR_RESOLVE_DELAY_MS = 4000;

export const STATUS_BARS = [
  { key: 'hunger', label: '饱腹', color: 'bg-orange-400' },
  { key: 'energy', label: '精力', color: 'bg-yellow-400' },
  { key: 'mood', label: '心情', color: 'bg-pink-400' },
  { key: 'clean', label: '清洁', color: 'bg-cyan-400' },
];

export const SPECIES = [
  {
    type: 'pudding',
    name: '绿茶布丁',
    baseColor: 'bg-green-300',
    shape: '40% 40% 10% 10% / 50% 50% 10% 10%',
    powerRange: [20, 40],
    faces: ['( ¬ _ ¬ )', '( = _ = )', '( -.- )'],
  },
  {
    type: 'slime',
    name: '狂暴史莱姆',
    baseColor: 'bg-red-400',
    shape: '50% 50% 30% 30% / 60% 60% 40% 40%',
    powerRange: [50, 70],
    faces: ['( ◣ _ ◢ )', '( Ò 皿 Ó )', '( 💢°Д° )'],
  },
  {
    type: 'jelly',
    name: '抑郁果冻',
    baseColor: 'bg-blue-300',
    shape: '30% 30% 50% 50% / 40% 40% 60% 60%',
    powerRange: [10, 30],
    faces: ['( T ^ T )', '( ; ω ; )', '( Q _ Q )'],
  },
  {
    type: 'dumpling',
    name: '刺客水饺',
    baseColor: 'bg-gray-100',
    shape: '50% 50% 50% 50% / 100% 100% 10% 10%',
    powerRange: [40, 80],
    faces: ['( ≖_≖ )', '( ‵▽′ )', '( ¬､¬ )'],
  },
  {
    type: 'rock',
    name: '伪装石团子',
    baseColor: 'bg-stone-500',
    shape: '45% 55% 40% 60% / 55% 45% 60% 40%',
    powerRange: [60, 90],
    faces: ['( - _ - )', '( . _ . )', '( ￣ー￣ )'],
  },
];

export const ENEMY_TINTS = ['', 'brightness-90', 'brightness-110', 'hue-rotate-15', 'hue-rotate-30', 'hue-rotate-60'];
export const WAR_MOVE_POOL = ['clash', 'jump', 'stretch'];

export const WAR_MOVE_LABELS = {
  clash: '史莱姆推撞',
  jump: '泰山压顶',
  stretch: '拉面鞭挞',
};