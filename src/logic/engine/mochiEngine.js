import {
  INITIAL_HIDDEN_STATS,
  INITIAL_POSITION,
  INITIAL_STATS,
  ENEMY_TINTS,
  SPECIES,
  WAR_MOVE_LABELS,
  WAR_MOVE_POOL,
} from '../../data/mochiConfig.js';

export function clamp(value, min = 0, max = 100) {
  return Math.max(min, Math.min(max, value));
}

function clampRange(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function clampStats(stats) {
  return {
    hunger: clamp(stats.hunger),
    energy: clamp(stats.energy),
    mood: clamp(stats.mood),
    clean: clamp(stats.clean),
  };
}

export function createInitialStats() {
  return { ...INITIAL_STATS };
}

export function createInitialHiddenStats() {
  return { ...INITIAL_HIDDEN_STATS };
}

export function createInitialPosition() {
  return { ...INITIAL_POSITION };
}

export function canHandleBaseAction(status) {
  return status === 'idle' || status === 'hungry_sulking' || status === 'dirty_sulking';
}

export function stepWorld({ stats, status, position, hiddenStats, rng = Math.random }) {
  if (status === 'sleeping') {
    return {
      stats: clampStats({
        hunger: stats.hunger - 0.2,
        energy: stats.energy + 5,
        mood: stats.mood - 0.1,
        clean: stats.clean - 0.1,
      }),
      status,
      position,
    };
  }

  const energyDrain = 1 - (hiddenStats.laziness / 100) * 0.5;
  const nextStats = clampStats({
    hunger: stats.hunger - 0.8,
    energy: stats.energy - energyDrain,
    mood: stats.mood - 0.5 + (stats.clean > 80 ? 0.2 : -0.5),
    clean: stats.clean - 0.4,
  });

  let nextStatus = status;
  if (nextStats.hunger === 0) {
    nextStatus = 'hungry_sulking';
  } else if (nextStats.clean < 20) {
    nextStatus = 'dirty_sulking';
  } else if (nextStats.energy === 0) {
    nextStatus = 'sleeping';
  } else if (status === 'hungry_sulking' && nextStats.hunger > 30) {
    nextStatus = 'idle';
  } else if (status === 'dirty_sulking' && nextStats.clean > 50) {
    nextStatus = 'idle';
  }

  let nextPosition = position;
  if (status === 'idle') {
    const roll = rng() * 100;
    if (roll < hiddenStats.curiosity * 0.8) {
      nextPosition = {
        x: clampRange(position.x + (rng() - 0.5) * 40, 20, 80),
        y: clampRange(position.y + (rng() - 0.5) * 30, 40, 85),
      };
    }
    if (roll > 100 - hiddenStats.trust * 0.5) {
      nextPosition = {
        x: nextPosition.x + (50 - nextPosition.x) * 0.2,
        y: nextPosition.y + (60 - nextPosition.y) * 0.2,
      };
    }
  }

  return {
    stats: nextStats,
    status: nextStatus,
    position: nextPosition,
  };
}

export function resolveInteraction(actionType, { stats, hiddenStats }) {
  const nextHiddenStats = { ...hiddenStats };
  let nextStats = { ...stats };
  let message = '';
  let thought = null;
  let nextStatus = 'idle';
  let trustDelta = 0;
  let curiosityDelta = 0;
  let lazinessDelta = 0;
  let fitnessDelta = 0;

  if (actionType === 'feed') {
    if (stats.hunger > 90 && hiddenStats.laziness > 70) {
      message = '麻糬把食物当成了枕头睡觉。';
      thought = '💤';
      nextStatus = 'sleeping';
      lazinessDelta = 2;
    } else if (stats.hunger > 90) {
      message = '麻糬摇了摇头，已经很饱了。';
      thought = '❌';
    } else if (hiddenStats.laziness > 80) {
      message = '麻糬懒得张嘴，像史莱姆一样蔓延过去包裹了食物。';
      thought = '🍙';
      nextStatus = 'melting';
      lazinessDelta = 2;
    } else {
      message = '你喂了麻糬一口星尘。';
      thought = '🍙';
      nextStatus = 'eating';
      trustDelta = 1;
    }

    if (nextStatus !== 'idle' && nextStatus !== 'sleeping') {
      nextStats = clampStats({
        ...nextStats,
        hunger: nextStats.hunger + 30,
        clean: nextStats.clean - 5,
      });
    }
  }

  if (actionType === 'pet') {
    if (stats.clean < 30) {
      message = '麻糬抖了你一手灰。';
      thought = '💨';
      nextStatus = 'dirty_sulking';
    } else if (hiddenStats.trust > 80 && stats.energy < 40) {
      message = '麻糬舒服地融化成了甜水。';
      thought = '❤️';
      nextStatus = 'melting';
      trustDelta = 2;
      lazinessDelta = 2;
    } else if (hiddenStats.laziness > 90) {
      message = '麻糬舒服得漏气，变成了一张面饼。';
      thought = '💨';
      nextStatus = 'melting';
      lazinessDelta = 3;
    } else if (hiddenStats.trust > 70 && hiddenStats.fitness > 40) {
      message = '麻糬开心地跳起来顶你的手指！';
      thought = '✨';
      trustDelta = 2;
      fitnessDelta = 1;
    } else {
      message = '麻糬发出了呼噜呼噜的声音。';
      thought = '❤️';
      trustDelta = 1;
    }

    if (nextStatus !== 'dirty_sulking') {
      nextStats = clampStats({
        ...nextStats,
        mood: nextStats.mood + 15 + hiddenStats.trust * 0.1,
      });
    }
  }

  if (actionType === 'play') {
    if (stats.energy < 20) {
      message = '麻糬太累了，连摇晃的力气都没有。';
      thought = '❌';
      lazinessDelta = 1;
    } else if (hiddenStats.fitness < 30) {
      message = '玩了两下，麻糬就气喘吁吁地瘫倒了。';
      thought = '💦';
      nextStatus = 'melting';
      fitnessDelta = 1;
      lazinessDelta = 1;
    } else {
      message = '你和麻糬玩了捉迷藏，它玩得很开心！';
      thought = '✨';
      curiosityDelta = 2;
      fitnessDelta = 1;
      lazinessDelta = -1;
    }

    if (nextStatus !== 'idle' && nextStatus !== 'melting') {
      nextStats = clampStats({
        ...nextStats,
        mood: nextStats.mood + 20,
        energy: nextStats.energy - 20,
        hunger: nextStats.hunger - 15,
      });
    }
  }

  nextHiddenStats.trust = clamp(nextHiddenStats.trust + trustDelta);
  nextHiddenStats.curiosity = clamp(nextHiddenStats.curiosity + curiosityDelta);
  nextHiddenStats.laziness = clamp(nextHiddenStats.laziness + lazinessDelta);
  nextHiddenStats.fitness = clamp(nextHiddenStats.fitness + fitnessDelta);

  return {
    stats: nextStats,
    hiddenStats: nextHiddenStats,
    message,
    thought,
    status: nextStatus,
    autoResetStatus: nextStatus === 'eating' || nextStatus === 'melting',
  };
}

export function resolveCleaning({ stats, status }) {
  if (stats.clean > 90) {
    return {
      stats,
      message: '已经亮晶晶了！',
      thought: null,
      status,
    };
  }

  return {
    stats: clampStats({
      ...stats,
      clean: 100,
      mood: stats.mood + 5,
    }),
    message: '你擦掉了麻糬身上的灰尘，它焕然一新！',
    thought: '✨',
    status: status === 'dirty_sulking' ? 'idle' : status,
  };
}

export function resolveTrainingSuccess({ stats, hiddenStats }) {
  return {
    stats: clampStats({
      ...stats,
      energy: stats.energy - 30,
      hunger: stats.hunger - 20,
    }),
    hiddenStats: {
      ...hiddenStats,
      fitness: clamp(hiddenStats.fitness + 15),
      laziness: clamp(hiddenStats.laziness - 5),
    },
    message: '成功！体能暴涨！( ✧ ω ✧ )',
  };
}

export function resolveTrainingFailure({ stats, hiddenStats }) {
  return {
    stats: clampStats({
      ...stats,
      energy: stats.energy - 10,
      mood: stats.mood + 10,
    }),
    hiddenStats: {
      ...hiddenStats,
      laziness: clamp(hiddenStats.laziness + 2),
      fitness: clamp(hiddenStats.fitness + 2),
    },
    message: '没力气了...麻糬干脆把方糖当床睡。( ˘ ω ˘ )',
  };
}

export function resolveAdventureReturn({ hiddenStats, rng = Math.random }) {
  const nextHiddenStats = { ...hiddenStats };
  const roll = rng();
  let message = '【归来】在门口睡了一觉。';

  if (roll < 0.3) {
    nextHiddenStats.laziness = clamp(nextHiddenStats.laziness + 2);
  } else if (roll < 0.6) {
    nextHiddenStats.curiosity = clamp(nextHiddenStats.curiosity + 5);
    message = '【归来】带回了一片奇怪的树叶。';
  } else {
    nextHiddenStats.fitness = clamp(nextHiddenStats.fitness + 5);
    message = '【归来】爬了很高很高的树！';
  }

  return {
    hiddenStats: nextHiddenStats,
    message,
    mood: 100,
  };
}

export function createOpponent(rng = Math.random) {
  const baseSpecies = SPECIES[Math.floor(rng() * SPECIES.length)];
  const scale = 0.8 + rng() * 0.6;
  const tint = ENEMY_TINTS[Math.floor(rng() * ENEMY_TINTS.length)];
  const move = WAR_MOVE_POOL[Math.floor(rng() * WAR_MOVE_POOL.length)];

  return {
    ...baseSpecies,
    face: baseSpecies.faces[Math.floor(rng() * baseSpecies.faces.length)],
    power: Math.floor(rng() * (baseSpecies.powerRange[1] - baseSpecies.powerRange[0])) + baseSpecies.powerRange[0],
    scale,
    tint,
    move,
  };
}

export function getWarMoveLabel(move) {
  return WAR_MOVE_LABELS[move] ?? WAR_MOVE_LABELS.clash;
}

export function resolveWarOutcome({ stats, hiddenStats, opponent, rng = Math.random }) {
  const nextHiddenStats = { ...hiddenStats };
  let warPhase = 'lost';
  let message = '噗嗤...麻糬承受不住，被挤成了一张飞舞的大饼。败下阵来。';
  let nextStats = clampStats({
    ...stats,
    energy: stats.energy - 30,
    hunger: stats.hunger - 15,
    clean: stats.clean - 20,
  });

  if (nextHiddenStats.laziness > 80 || stats.energy < 30) {
    warPhase = 'sleep_together';
    message = `麻糬觉得打仗太累了，干脆靠在 ${opponent.name} 身上睡着了...`;
    nextHiddenStats.laziness = clamp(nextHiddenStats.laziness + 5);
    nextHiddenStats.trust = clamp(nextHiddenStats.trust + 2);
    nextStats = clampStats({
      ...stats,
      mood: 100,
      energy: stats.energy + 20,
    });
  } else if (nextHiddenStats.fitness + rng() * 30 > opponent.power) {
    warPhase = 'won';
    message = `砰！麻糬极具弹性地一扭，把 ${opponent.name} 远远地弹飞了！大获全胜！`;
    nextHiddenStats.fitness = clamp(nextHiddenStats.fitness + 10);
    nextHiddenStats.curiosity = clamp(nextHiddenStats.curiosity + 5);
    nextStats = clampStats({
      ...stats,
      mood: stats.mood + 30,
      energy: stats.energy - 20,
      hunger: stats.hunger - 15,
    });
  } else {
    nextHiddenStats.fitness = clamp(nextHiddenStats.fitness + 2);
  }

  return {
    stats: nextStats,
    hiddenStats: nextHiddenStats,
    warPhase,
    message,
  };
}