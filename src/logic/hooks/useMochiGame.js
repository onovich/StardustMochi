import { useEffect, useRef, useState } from 'react';
import {
  ADVENTURE_DURATION_TICKS,
  CLEANING_RESET_MS,
  INITIAL_MESSAGE,
  INTERACTION_RESET_MS,
  TRAINING_DECAY_MS,
  TRAINING_FAIL_DELAY_MS,
  TRAINING_SUCCESS_DELAY_MS,
  TRAINING_TAP_STEP,
  WAR_FIGHT_DELAY_MS,
  WAR_INTRO_DELAY_MS,
  WAR_RESOLVE_DELAY_MS,
  WORLD_TICK_MS,
} from '../../data/mochiConfig.js';
import {
  canHandleBaseAction,
  clamp,
  createInitialHiddenStats,
  createInitialPosition,
  createInitialStats,
  createOpponent,
  getWarMoveLabel,
  resolveAdventureReturn,
  resolveCleaning,
  resolveInteraction,
  resolveTrainingFailure,
  resolveTrainingSuccess,
  resolveWarOutcome,
  stepWorld,
} from '../engine/mochiEngine.js';

export function useMochiGame() {
  const [stats, setStats] = useState(createInitialStats);
  const hiddenStats = useRef(createInitialHiddenStats());
  const [status, setStatus] = useState('idle');
  const [position, setPosition] = useState(createInitialPosition);
  const [isNight, setIsNight] = useState(false);
  const [thought, setThought] = useState(null);
  const [message, setMessage] = useState(INITIAL_MESSAGE);
  const [, setAdvCountdown] = useState(0);
  const [, setTrainProgress] = useState(0);
  const [trainPhase, setTrainPhase] = useState('idle');
  const [opponent, setOpponent] = useState(null);
  const [warPhase, setWarPhase] = useState('intro');

  function handleAdventureReturn() {
    const result = resolveAdventureReturn({ hiddenStats: hiddenStats.current });
    hiddenStats.current = result.hiddenStats;
    setStatus('idle');
    setMessage(result.message);
    setStats((currentStats) => ({
      ...currentStats,
      mood: result.mood,
    }));
  }

  useEffect(() => {
    const timer = setInterval(() => {
      if (status === 'adventuring') {
        setAdvCountdown((currentCountdown) => {
          if (currentCountdown <= 1) {
            handleAdventureReturn();
            return 0;
          }

          return currentCountdown - 1;
        });
        return;
      }

      if (status === 'training' || status === 'war') {
        return;
      }

      const nextFrame = stepWorld({
        stats,
        status,
        position,
        hiddenStats: hiddenStats.current,
      });

      setStats(nextFrame.stats);
      if (nextFrame.status !== status) {
        setStatus(nextFrame.status);
      }

      if (nextFrame.position.x !== position.x || nextFrame.position.y !== position.y) {
        setPosition(nextFrame.position);
      }
    }, WORLD_TICK_MS);

    return () => clearInterval(timer);
  }, [stats, status, position.x, position.y]);

  function executeAction(actionType) {
    if (!canHandleBaseAction(status)) {
      return;
    }

    const result = resolveInteraction(actionType, {
      stats,
      hiddenStats: hiddenStats.current,
    });

    hiddenStats.current = result.hiddenStats;
    setStats(result.stats);
    setMessage(result.message);
    setThought(result.thought);
    setStatus(result.status);

    setTimeout(() => {
      if (result.autoResetStatus) {
        setStatus('idle');
      }
      setThought(null);
    }, INTERACTION_RESET_MS);
  }

  function handleClean() {
    if (status !== 'idle' && status !== 'dirty_sulking') {
      return;
    }

    const result = resolveCleaning({ stats, status });
    setStats(result.stats);
    setMessage(result.message);
    setThought(result.thought);
    setStatus(result.status);

    if (result.thought) {
      setTimeout(() => setThought(null), CLEANING_RESET_MS);
    }
  }

  function toggleLight() {
    if (status === 'adventuring' || status === 'war') {
      return;
    }

    setIsNight((currentNightState) => {
      if (!currentNightState) {
        setStatus('sleeping');
        setMessage('关灯了。麻糬慢慢闭上了眼睛...');
      } else {
        setStatus('idle');
        setMessage('早安！麻糬伸了个懒腰。');
      }

      return !currentNightState;
    });
  }

  function startTraining() {
    if (stats.energy < 40) {
      setMessage('精力不足，特训会受伤的。');
      return;
    }

    setStatus('training');
    setTrainPhase('idle');
    setTrainProgress(0);
    setMessage("【特训开始】连点'加油'举起方糖！");
  }

  function cancelTraining() {
    setStatus('idle');
    setTrainPhase('idle');
    setTrainProgress(0);
  }

  function doTrainTap() {
    if (trainPhase === 'idle') {
      setTrainPhase('lifting');
    }

    setTrainProgress((currentProgress) => {
      const nextProgress = currentProgress + TRAINING_TAP_STEP;
      if (nextProgress >= 100) {
        const result = resolveTrainingSuccess({
          stats,
          hiddenStats: hiddenStats.current,
        });

        hiddenStats.current = result.hiddenStats;
        setTrainPhase('success');
        setMessage(result.message);
        setStats(result.stats);
        setTimeout(() => setStatus('idle'), TRAINING_SUCCESS_DELAY_MS);
        return 100;
      }

      return nextProgress;
    });
  }

  useEffect(() => {
    if (status !== 'training' || trainPhase !== 'lifting') {
      return undefined;
    }

    const fallTimer = setInterval(() => {
      setTrainProgress((currentProgress) => {
        const nextProgress = currentProgress - (5 + hiddenStats.current.laziness * 0.1);
        if (nextProgress <= 0) {
          const result = resolveTrainingFailure({
            stats,
            hiddenStats: hiddenStats.current,
          });

          hiddenStats.current = result.hiddenStats;
          setTrainPhase('failed');
          setMessage(result.message);
          setStats(result.stats);
          setTimeout(() => setStatus('idle'), TRAINING_FAIL_DELAY_MS);
          return 0;
        }

        return nextProgress;
      });
    }, TRAINING_DECAY_MS);

    return () => clearInterval(fallTimer);
  }, [stats, status, trainPhase]);

  function startAdventure() {
    if (stats.energy < 50) {
      setMessage('要睡好才能去探险哦！');
      return;
    }

    setStatus('adventuring');
    setAdvCountdown(ADVENTURE_DURATION_TICKS);
    setMessage('背上小包袱出门了...');
    setStats((currentStats) => ({
      ...currentStats,
      energy: clamp(currentStats.energy - 40),
      hunger: clamp(currentStats.hunger - 30),
    }));
  }

  function startWar() {
    if (stats.energy < 40 || stats.hunger < 30) {
      setMessage('状态不佳，上战场会被秒扁的！');
      return;
    }

    const enemyInstance = createOpponent();
    setOpponent(enemyInstance);
    setStatus('war');
    setWarPhase('intro');
    setMessage(`【糯叽叽遭遇战】出现了一只野生的 ${enemyInstance.name}！它使用了「${getWarMoveLabel(enemyInstance.move)}」准备攻击！`);
  }

  useEffect(() => {
    if (status !== 'war' || !opponent) {
      return undefined;
    }

    let timer1;
    let timer2;

    if (warPhase === 'intro') {
      timer1 = setTimeout(() => setWarPhase('fighting'), WAR_INTRO_DELAY_MS);
    } else if (warPhase === 'fighting') {
      timer2 = setTimeout(() => {
        const result = resolveWarOutcome({
          stats,
          hiddenStats: hiddenStats.current,
          opponent,
        });

        hiddenStats.current = result.hiddenStats;
        setWarPhase(result.warPhase);
        setMessage(result.message);
        setStats(result.stats);
      }, WAR_FIGHT_DELAY_MS);
    } else if (warPhase === 'won' || warPhase === 'lost' || warPhase === 'sleep_together') {
      timer1 = setTimeout(() => {
        setStatus(warPhase === 'sleep_together' ? 'sleeping' : 'idle');
        setOpponent(null);
      }, WAR_RESOLVE_DELAY_MS);
    }

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [stats, status, warPhase, opponent]);

  return {
    stats,
    status,
    position,
    isNight,
    thought,
    message,
    trainPhase,
    opponent,
    warPhase,
    actions: {
      executeAction,
      handleClean,
      toggleLight,
      startTraining,
      cancelTraining,
      doTrainTap,
      startAdventure,
      startWar,
    },
  };
}