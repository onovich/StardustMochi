import React, { useState, useEffect, useRef } from 'react';
import { Utensils, Heart, Moon, Sun, Bath, Activity, Info, Map, Dumbbell, Swords, ArrowLeft } from 'lucide-react';

const customStyles = `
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

  /* 战斗动画：招式 1 - 推撞 */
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

  /* 战斗动画：招式 2 - 泰山压顶 (敌人跳跃) */
  @keyframes jump-attack {
    0%, 100% { left: 75%; transform: translate(-50%, -50%) scale(1); }
    30% { left: 60%; top: 20%; transform: translate(-50%, -50%) scale(0.8, 1.2); }
    50% { left: 50%; top: 60%; transform: translate(-50%, -50%) scale(1.5, 0.5); }
  }
  @keyframes get-squished {
    0%, 40%, 100% { transform: translate(-50%, -50%) scale(1); }
    50% { transform: translate(-50%, -50%) scale(1.6, 0.3) translateY(40px); }
  }

  /* 战斗动画：招式 3 - 拉面鞭挞 (敌人拉长) */
  @keyframes stretch-attack {
    0%, 100% { left: 75%; transform: translate(-50%, -50%) scale(1); }
    40% { left: 75%; transform: translate(-50%, -50%) scale(0.5, 1.5); }
    50% { left: 50%; transform: translate(-50%, -50%) scale(3, 0.5); }
  }
  @keyframes get-slapped {
    0%, 40%, 100% { transform: translate(-50%, -50%) scale(1); }
    50% { transform: translate(-50%, -50%) scale(0.7, 1.2) rotate(-15deg); left: 40%; }
  }

  /* 击飞动画 */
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

// 敌人种族基因库
const SPECIES = [
  { type: 'pudding', name: '绿茶布丁', baseColor: 'bg-green-300', shape: '40% 40% 10% 10% / 50% 50% 10% 10%', powerRange: [20, 40], faces: ['( ¬ _ ¬ )', '( = _ = )', '( -.- )'] },
  { type: 'slime', name: '狂暴史莱姆', baseColor: 'bg-red-400', shape: '50% 50% 30% 30% / 60% 60% 40% 40%', powerRange: [50, 70], faces: ['( ◣ _ ◢ )', '( Ò 皿 Ó )', '( 💢°Д° )'] },
  { type: 'jelly', name: '抑郁果冻', baseColor: 'bg-blue-300', shape: '30% 30% 50% 50% / 40% 40% 60% 60%', powerRange: [10, 30], faces: ['( T ^ T )', '( ; ω ; )', '( Q _ Q )'] },
  { type: 'dumpling', name: '刺客水饺', baseColor: 'bg-gray-100', shape: '50% 50% 50% 50% / 100% 100% 10% 10%', powerRange: [40, 80], faces: ['( ≖_≖ )', '( ‵▽′ )', '( ¬､¬ )'] },
  { type: 'rock', name: '伪装石团子', baseColor: 'bg-stone-500', shape: '45% 55% 40% 60% / 55% 45% 60% 40%', powerRange: [60, 90], faces: ['( - _ - )', '( . _ . )', '( ￣ー￣ )'] },
];

export default function App() {
  const [stats, setStats] = useState({ hunger: 70, energy: 80, mood: 60, clean: 100 });
  const hiddenStats = useRef({ trust: 40, curiosity: 50, laziness: 40, fitness: 30 });

  const [status, setStatus] = useState('idle');
  const [position, setPosition] = useState({ x: 50, y: 50 });
  const [isNight, setIsNight] = useState(false);
  const [thought, setThought] = useState(null);
  const [message, setMessage] = useState("麻糬好奇地打量着这个世界。");

  // 探险与特训状态
  const [advCountdown, setAdvCountdown] = useState(0);
  const [trainProgress, setTrainProgress] = useState(0);
  const [trainPhase, setTrainPhase] = useState('idle');
  
  // 战争状态
  const [opponent, setOpponent] = useState(null);
  const [warPhase, setWarPhase] = useState('intro'); // intro, fighting, won, lost, sleep_together

  // 核心自然消耗循环
  useEffect(() => {
    const tickRate = 3000;
    const timer = setInterval(() => {
      if (status === 'adventuring') {
        setAdvCountdown(p => { if (p <= 1) { handleAdventureReturn(); return 0; } return p - 1; });
        return;
      }
      if (status === 'training' || status === 'war') return;

      setStats(prev => {
        if (status === 'sleeping') {
          return {
            hunger: Math.max(0, prev.hunger - 0.2), energy: Math.min(100, prev.energy + 5),
            mood: Math.max(0, prev.mood - 0.1), clean: Math.max(0, prev.clean - 0.1),
          };
        }
        const energyDrain = 1 - ((hiddenStats.current.laziness / 100) * 0.5);
        let newStats = {
          hunger: Math.max(0, prev.hunger - 0.8), energy: Math.max(0, prev.energy - energyDrain),
          mood: Math.max(0, Math.min(100, prev.mood - 0.5 + (prev.clean > 80 ? 0.2 : -0.5))),
          clean: Math.max(0, prev.clean - 0.4),
        };
        if (newStats.hunger === 0) setStatus('hungry_sulking');
        else if (newStats.clean < 20) setStatus('dirty_sulking');
        else if (newStats.energy === 0) setStatus('sleeping');
        else if (status === 'hungry_sulking' && newStats.hunger > 30) setStatus('idle');
        else if (status === 'dirty_sulking' && newStats.clean > 50) setStatus('idle');
        return newStats;
      });

      if (status === 'idle') {
        const rand = Math.random() * 100;
        if (rand < hiddenStats.current.curiosity * 0.8) setPosition({ x: Math.max(20, Math.min(80, position.x + (Math.random() - 0.5) * 40)), y: Math.max(40, Math.min(85, position.y + (Math.random() - 0.5) * 30)) });
        if (rand > 100 - (hiddenStats.current.trust * 0.5)) setPosition(prev => ({ x: prev.x + (50 - prev.x) * 0.2, y: prev.y + (60 - prev.y) * 0.2 }));
      }
    }, tickRate);
    return () => clearInterval(timer);
  }, [status, position.x, position.y]);

  // --- 完整多因子互动系统 ---
  const executeAction = (actionType) => {
    if (status !== 'idle' && status !== 'hungry_sulking' && status !== 'dirty_sulking') return;
    const s = stats, h = hiddenStats.current;
    let msg = "", emo = null, state = 'idle', t = 0, l = 0, c = 0, f = 0;

    if (actionType === 'feed') {
      if (s.hunger > 90 && h.laziness > 70) { msg = "麻糬把食物当成了枕头睡觉。"; emo = '💤'; state = 'sleeping'; l=2; }
      else if (s.hunger > 90) { msg = "麻糬摇了摇头，已经很饱了。"; emo = '❌'; }
      else if (h.laziness > 80) { msg = "麻糬懒得张嘴，像史莱姆一样蔓延过去包裹了食物。"; emo = '🍙'; state = 'melting'; l=2; }
      else { msg = "你喂了麻糬一口星尘。"; emo = '🍙'; state = 'eating'; t=1; }
      if (state !== 'idle' && state !== 'sleeping') setStats(p => ({ ...p, hunger: Math.min(100, p.hunger + 30), clean: Math.max(0, p.clean - 5) }));
    } 
    else if (actionType === 'pet') {
      if (s.clean < 30) { msg = "麻糬抖了你一手灰。"; emo = '💨'; state = 'dirty_sulking'; }
      else if (h.trust > 80 && s.energy < 40) { msg = "麻糬舒服地融化成了甜水。"; emo = '❤️'; state = 'melting'; t=2; l=2; }
      else if (h.laziness > 90) { msg = "麻糬舒服得漏气，变成了一张面饼。"; emo = '💨'; state = 'melting'; l=3; }
      else if (h.trust > 70 && h.fitness > 40) { msg = "麻糬开心地跳起来顶你的手指！"; emo = '✨'; t=2; f=1; }
      else { msg = "麻糬发出了呼噜呼噜的声音。"; emo = '❤️'; t=1; }
      if (state !== 'dirty_sulking') setStats(p => ({ ...p, mood: Math.min(100, p.mood + 15 + h.trust * 0.1) }));
    }
    else if (actionType === 'play') {
      if (s.energy < 20) { msg = "麻糬太累了，连摇晃的力气都没有。"; emo = '❌'; l=1; }
      else if (h.fitness < 30) { msg = "玩了两下，麻糬就气喘吁吁地瘫倒了。"; emo = '💦'; state = 'melting'; f=1; l=1; }
      else { msg = "你和麻糬玩了捉迷藏，它玩得很开心！"; emo = '✨'; c=2; f=1; l=-1; }
      if (state !== 'idle' && state !== 'melting') setStats(p => ({ ...p, mood: Math.min(100, p.mood + 20), energy: Math.max(0, p.energy - 20), hunger: Math.max(0, p.hunger - 15) }));
    }

    setMessage(msg); setThought(emo); setStatus(state);
    setTimeout(() => { if (state === 'eating' || state === 'melting') setStatus('idle'); setThought(null); }, 2500);
    h.trust = Math.max(0, Math.min(100, h.trust + t));
    h.laziness = Math.max(0, Math.min(100, h.laziness + l));
    h.curiosity = Math.max(0, Math.min(100, h.curiosity + c));
    h.fitness = Math.max(0, Math.min(100, h.fitness + f));
  };

  const handleClean = () => {
    if (status !== 'idle' && status !== 'dirty_sulking') return;
    if (stats.clean > 90) { setMessage("已经亮晶晶了！"); return; }
    setStats(p => ({ ...p, clean: 100, mood: Math.min(100, p.mood + 5) }));
    setThought('✨'); setMessage("你擦掉了麻糬身上的灰尘，它焕然一新！");
    if (status === 'dirty_sulking') setStatus('idle');
    setTimeout(() => setThought(null), 2000);
  };

  const toggleLight = () => {
    if (status === 'adventuring' || status === 'war') return;
    setIsNight(!isNight);
    if (!isNight) { setStatus('sleeping'); setMessage("关灯了。麻糬慢慢闭上了眼睛..."); } 
    else { setStatus('idle'); setMessage("早安！麻糬伸了个懒腰。"); }
  };

  // --- 特训与探险 ---
  const startTraining = () => {
    if (stats.energy < 40) { setMessage("精力不足，特训会受伤的。"); return; }
    setStatus('training'); setTrainPhase('idle'); setTrainProgress(0);
    setMessage("【特训开始】连点'加油'举起方糖！");
  };
  const doTrainTap = () => {
    if (trainPhase === 'idle') setTrainPhase('lifting');
    setTrainProgress(p => {
      if (p + 20 >= 100) { 
        setTrainPhase('success'); setMessage("成功！体能暴涨！( ✧ ω ✧ )"); 
        hiddenStats.current.fitness = Math.min(100, hiddenStats.current.fitness + 15); 
        hiddenStats.current.laziness = Math.max(0, hiddenStats.current.laziness - 5);
        setStats(prev => ({ ...prev, energy: prev.energy - 30, hunger: prev.hunger - 20 }));
        setTimeout(() => setStatus('idle'), 3000); return 100; 
      }
      return p + 20;
    });
  };
  useEffect(() => {
    if (status === 'training' && trainPhase === 'lifting') {
      const fallTimer = setInterval(() => {
        setTrainProgress(p => {
          const next = p - (5 + hiddenStats.current.laziness * 0.1);
          if (next <= 0) {
            setTrainPhase('failed'); setMessage("没力气了...麻糬干脆把方糖当床睡。( ˘ ω ˘ )");
            hiddenStats.current.laziness += 2; hiddenStats.current.fitness += 2;
            setStats(prev => ({ ...prev, energy: prev.energy - 10, mood: prev.mood + 10 }));
            setTimeout(() => setStatus('idle'), 3500); return 0;
          }
          return next;
        });
      }, 500);
      return () => clearInterval(fallTimer);
    }
  }, [status, trainPhase]);

  const startAdventure = () => { 
    if (stats.energy < 50) { setMessage("要睡好才能去探险哦！"); return; }
    setStatus('adventuring'); setAdvCountdown(5); setMessage("背上小包袱出门了..."); 
    setStats(p => ({...p, energy: p.energy - 40, hunger: p.hunger - 30}));
  };
  const handleAdventureReturn = () => { 
    setStatus('idle'); 
    const r = Math.random();
    if (r < 0.3) { setMessage("【归来】在门口睡了一觉。"); hiddenStats.current.laziness += 2; }
    else if (r < 0.6) { setMessage("【归来】带回了一片奇怪的树叶。"); hiddenStats.current.curiosity += 5; }
    else { setMessage("【归来】爬了很高很高的树！"); hiddenStats.current.fitness += 5; }
    setStats(p => ({...p, mood: 100})); 
  };


  // --- 史诗级糯叽叽世界大战 ---
  const startWar = () => {
    if (stats.energy < 40 || stats.hunger < 30) { setMessage("状态不佳，上战场会被秒扁的！"); return; }
    
    // 生成独特的敌人个体
    const baseSpecies = SPECIES[Math.floor(Math.random() * SPECIES.length)];
    const scale = 0.8 + Math.random() * 0.6; // 0.8x 到 1.4x 大小
    const tints = ['', 'brightness-90', 'brightness-110', 'hue-rotate-15', 'hue-rotate-30', 'hue-rotate-60'];
    const tint = tints[Math.floor(Math.random() * tints.length)];
    const moves = ['clash', 'jump', 'stretch']; // 招式池
    
    const enemyInstance = {
      ...baseSpecies,
      face: baseSpecies.faces[Math.floor(Math.random() * baseSpecies.faces.length)],
      power: Math.floor(Math.random() * (baseSpecies.powerRange[1] - baseSpecies.powerRange[0])) + baseSpecies.powerRange[0],
      scale: scale,
      tint: tint,
      move: moves[Math.floor(Math.random() * moves.length)]
    };

    setOpponent(enemyInstance);
    setStatus('war'); setWarPhase('intro');
    setMessage(`【糯叽叽遭遇战】出现了一只野生的 ${enemyInstance.name}！它使用了「${
      enemyInstance.move==='clash'?'史莱姆推撞':enemyInstance.move==='jump'?'泰山压顶':'拉面鞭挞'
    }」准备攻击！`);
  };

  useEffect(() => {
    if (status !== 'war' || !opponent) return;

    let timer1, timer2;
    if (warPhase === 'intro') {
      timer1 = setTimeout(() => setWarPhase('fighting'), 2500);
    } else if (warPhase === 'fighting') {
      timer2 = setTimeout(() => {
        const h = hiddenStats.current;
        // 战斗判定：慵懒度极高则弃权共眠
        if (h.laziness > 80 || stats.energy < 30) {
          setWarPhase('sleep_together');
          setMessage(`麻糬觉得打仗太累了，干脆靠在 ${opponent.name} 身上睡着了...`);
          h.laziness += 5; h.trust += 2;
          setStats(p => ({ ...p, mood: 100, energy: Math.min(100, p.energy + 20) }));
        } else if (h.fitness + (Math.random()*30) > opponent.power) {
          setWarPhase('won');
          setMessage(`砰！麻糬极具弹性地一扭，把 ${opponent.name} 远远地弹飞了！大获全胜！`);
          h.fitness += 10; h.curiosity += 5;
          setStats(p => ({ ...p, mood: Math.min(100, p.mood + 30), energy: p.energy - 20, hunger: p.hunger - 15 }));
        } else {
          setWarPhase('lost');
          setMessage(`噗嗤...麻糬承受不住，被挤成了一张飞舞的大饼。败下阵来。`);
          h.fitness += 2;
          setStats(p => ({ ...p, energy: p.energy - 30, hunger: p.hunger - 15, clean: p.clean - 20 }));
        }
      }, 4000); // 战斗动画持续4秒
    } else if (['won', 'lost', 'sleep_together'].includes(warPhase)) {
      timer1 = setTimeout(() => {
        setStatus(warPhase === 'sleep_together' ? 'sleeping' : 'idle');
        setOpponent(null);
      }, 4000);
    }

    return () => { clearTimeout(timer1); clearTimeout(timer2); };
  }, [warPhase, status, opponent]);


  // --- 渲染助手 ---
  const getMochiColor = () => {
    if (status === 'dirty_sulking') return 'bg-stone-400';
    if (status === 'hungry_sulking') return 'bg-blue-300';
    if (stats.mood < 30) return 'bg-purple-300';
    return 'bg-pink-200';
  };
  const getFace = () => {
    if (status === 'sleeping' || warPhase === 'sleep_together') return '( ˘ ω ˘ )';
    if (status === 'war') {
      if (warPhase === 'intro') return '( Ò 皿 Ó )'; 
      if (warPhase === 'fighting') return '( > 皿 < )';
      if (warPhase === 'won') return '( ✧ ω ✧ )';
      if (warPhase === 'lost') return '( @ _ @ )';
    }
    if (status === 'melting') return '( ˘ ▽ ˘ )';
    if (status === 'training') {
      if (trainPhase === 'lifting') return '( > 皿 < )';
      if (trainPhase === 'success') return '( ✧ ω ✧ )';
      if (trainPhase === 'failed') return '( ˘ ▽ ˘ )zZ';
    }
    if (stats.mood < 40) return '( • . • )';
    return '( • ω • )';
  };

  // 决定战斗时麻糬的受击动画
  const getMochiWarAnimation = () => {
    if (warPhase !== 'fighting') return '';
    if (opponent.move === 'jump') return 'war-get-squished top-1/2 left-1/2';
    if (opponent.move === 'stretch') return 'war-get-slapped top-1/2';
    return 'war-clash-left top-1/2'; // 默认 clash
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 font-sans select-none">
      <style>{customStyles}</style>
      
      <div className={`relative w-full max-w-sm rounded-[3rem] shadow-2xl p-6 transition-colors duration-1000 ${isNight ? 'bg-slate-800' : 'bg-white'}`}>
        
        {/* 顶部状态 */}
        <div className={`mb-4 p-3 rounded-2xl grid grid-cols-2 gap-2 transition-colors duration-1000 ${isNight ? 'bg-slate-700/50' : 'bg-gray-50'}`}>
          {['饱腹', '精力', '心情', '清洁'].map((label, i) => {
            const val = [stats.hunger, stats.energy, stats.mood, stats.clean][i];
            const colors = ['bg-orange-400', 'bg-yellow-400', 'bg-pink-400', 'bg-cyan-400'];
            return (
              <div key={label} className="flex items-center gap-1 text-xs text-gray-500">
                <span className="w-8 text-right">{label}</span>
                <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className={`h-full ${val < 30 ? 'bg-red-400' : colors[i]} transition-all duration-500`} style={{ width: `${val}%` }} />
                </div>
              </div>
            )
          })}
        </div>

        {/* 主屏幕 */}
        <div className={`relative w-full h-64 rounded-3xl overflow-hidden transition-colors duration-1000 border-4 border-gray-100 
          ${isNight ? 'bg-indigo-950' : status === 'war' ? 'bg-orange-50' : status === 'adventuring' ? 'bg-green-50' : 'bg-sky-50'}
        `}>
          {status === 'war' && <div className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none text-8xl">⚔️</div>}
          {status === 'adventuring' && <div className="absolute inset-0 flex items-center justify-center opacity-50 text-6xl">🌲🌲</div>}

          {/* 实体层 - 麻糬 */}
          {status !== 'adventuring' && (
            <div 
              className={`absolute transition-all duration-500 ease-in-out flex flex-col items-center justify-center z-10
                ${status === 'war' && warPhase === 'intro' ? 'left-1/4 top-1/2 -translate-x-1/2 -translate-y-1/2' : ''}
                ${status === 'war' && warPhase === 'fighting' ? getMochiWarAnimation() : ''}
                ${status === 'war' && warPhase === 'sleep_together' ? 'left-[40%] top-[60%] -translate-x-1/2 -translate-y-1/2 mochi-sleep' : ''}
                ${status === 'war' && warPhase === 'won' ? 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-125 mochi-idle' : ''}
                ${status === 'war' && warPhase === 'lost' ? 'war-fly-left top-1/2' : ''}
              `}
              style={status !== 'war' ? { 
                left: status === 'training' ? '50%' : `${position.x}%`, 
                top: status === 'training' ? '70%' : `${position.y}%`, 
                transform: 'translate(-50%, -50%)', width: '90px', height: '70px'
              } : { width: '90px', height: '70px' }}
            >
              {thought && <div className="absolute -top-10 thought-bubble text-2xl drop-shadow-md z-20">{thought}</div>}
              {status === 'war' && warPhase === 'intro' && <div className="absolute -top-6 text-xl">🛡️</div>}
              
              {/* 特训方糖 */}
              {status === 'training' && (
                <div className={`absolute w-16 h-16 bg-white border-2 border-gray-200 rounded shadow-md z-10 transition-transform duration-300
                  ${trainPhase === 'lifting' ? '-translate-y-8' : ''} ${trainPhase === 'success' ? '-translate-y-32 opacity-0' : ''} ${trainPhase === 'failed' ? 'translate-y-2 opacity-90' : ''}
                `}><div className="w-full h-full bg-slate-50 opacity-50" /></div>
              )}

              <div className={`mochi-body w-full h-full flex items-center justify-center text-gray-700 font-bold text-lg 
                ${getMochiColor()} 
                ${status === 'idle' ? 'mochi-idle' : ''} 
                ${status === 'sleeping' || trainPhase === 'failed' ? 'mochi-sleep' : ''} 
                ${status === 'melting' ? 'mochi-melt' : ''}
                ${trainPhase === 'lifting' ? 'mochi-shake' : ''}
              `}><span className="z-20">{getFace()}</span></div>
            </div>
          )}

          {/* 实体层 - 独特生成的敌人 */}
          {status === 'war' && opponent && (
            <div 
              key={opponent.name + opponent.power} // 强制刷新
              className={`absolute transition-all duration-500 ease-in-out flex flex-col items-center justify-center z-20
                ${warPhase === 'intro' ? 'left-3/4 top-1/2 -translate-x-1/2 -translate-y-1/2' : ''}
                ${warPhase === 'fighting' && opponent.move === 'clash' ? 'war-clash-right top-1/2' : ''}
                ${warPhase === 'fighting' && opponent.move === 'jump' ? 'war-jump-attack' : ''}
                ${warPhase === 'fighting' && opponent.move === 'stretch' ? 'war-stretch-attack top-1/2' : ''}
                ${warPhase === 'sleep_together' ? 'left-[60%] top-[60%] -translate-x-1/2 -translate-y-1/2 mochi-sleep' : ''}
                ${warPhase === 'won' ? 'war-fly-right top-1/2' : ''}
                ${warPhase === 'lost' ? 'left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 scale-125 mochi-idle' : ''}
              `}
              style={{ width: '90px', height: '70px', transform: `translate(-50%, -50%) scale(${opponent.scale})` }}
            >
              <div 
                className={`mochi-body w-full h-full flex items-center justify-center text-gray-800 font-bold text-lg 
                  ${opponent.baseColor} ${opponent.tint}
                  ${warPhase === 'intro' || warPhase === 'won' || warPhase === 'lost' ? 'mochi-idle' : ''}
                `}
                style={{ borderRadius: opponent.shape }}
              >
                 <span className="z-20 drop-shadow-sm">{warPhase === 'sleep_together' ? '( = ω = )' : opponent.face}</span>
              </div>
            </div>
          )}

          {status === 'adventuring' && (
            <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
               <Map size={40} className="mb-2 opacity-50 animate-pulse" />
               <p className="text-sm">探险中... </p>
            </div>
          )}
        </div>

        {/* 动态日志提示 */}
        <div className={`mt-3 min-h-[3rem] px-4 py-2 flex items-center justify-center rounded-xl text-sm text-center transition-colors duration-1000 ${isNight ? 'bg-slate-700 text-slate-300' : 'bg-gray-100 text-gray-600'}`}>
          {message}
        </div>

        {/* 底部操作面板 (横向滚动恢复所有互动) */}
        <div className="mt-4">
          {status === 'training' ? (
             <div className="flex gap-3">
               <button onClick={() => setStatus('idle')} className="flex-1 py-3 bg-gray-200 text-gray-600 rounded-xl font-bold">放弃</button>
               {trainPhase === 'idle' || trainPhase === 'lifting' ? (
                 <button onClick={doTrainTap} className="flex-[2] py-3 bg-red-400 hover:bg-red-500 text-white rounded-xl font-bold active:scale-95 transition-transform">加油！</button>
               ) : null}
             </div>
          ) : status === 'war' ? (
             <div className="flex justify-center p-4">
                <span className="text-gray-400 text-sm animate-pulse font-bold tracking-widest">
                  {warPhase === 'fighting' ? "激烈交锋中..." : "观战中..."}
                </span>
             </div>
          ) : status === 'adventuring' ? (
             <div className="flex justify-center p-4 text-gray-400 text-sm flex items-center gap-2"><ArrowLeft size={16} className="animate-bounce" /> 等待回家...</div>
          ) : (
            <div className="flex overflow-x-auto gap-3 pb-2 hide-scrollbar">
              <button onClick={() => executeAction('feed')} disabled={isNight} className="flex-shrink-0 flex flex-col items-center p-2 rounded-xl hover:bg-orange-100 text-gray-500 disabled:opacity-50"><div className="bg-orange-100 p-2 rounded-full mb-1"><Utensils size={18} className="text-orange-500" /></div><span className="text-xs">喂食</span></button>
              <button onClick={() => executeAction('pet')} disabled={isNight} className="flex-shrink-0 flex flex-col items-center p-2 rounded-xl hover:bg-pink-100 text-gray-500 disabled:opacity-50"><div className="bg-pink-100 p-2 rounded-full mb-1"><Heart size={18} className="text-pink-500" /></div><span className="text-xs">抚摸</span></button>
              <button onClick={() => executeAction('play')} disabled={isNight} className="flex-shrink-0 flex flex-col items-center p-2 rounded-xl hover:bg-purple-100 text-gray-500 disabled:opacity-50"><div className="bg-purple-100 p-2 rounded-full mb-1"><Activity size={18} className="text-purple-500" /></div><span className="text-xs">玩耍</span></button>
              <button onClick={handleClean} disabled={isNight} className="flex-shrink-0 flex flex-col items-center p-2 rounded-xl hover:bg-cyan-100 text-gray-500 disabled:opacity-50"><div className="bg-cyan-100 p-2 rounded-full mb-1"><Bath size={18} className="text-cyan-500" /></div><span className="text-xs">清理</span></button>
              <button onClick={startTraining} disabled={isNight} className="flex-shrink-0 flex flex-col items-center p-2 rounded-xl hover:bg-red-100 text-gray-500 disabled:opacity-50"><div className="bg-red-100 p-2 rounded-full mb-1"><Dumbbell size={18} className="text-red-500" /></div><span className="text-xs">特训</span></button>
              <button onClick={startWar} disabled={isNight} className="flex-shrink-0 flex flex-col items-center p-2 rounded-xl hover:bg-amber-100 text-gray-500 relative disabled:opacity-50">
                <div className="absolute -top-1 -right-1 flex h-3 w-3"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span><span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span></div>
                <div className="bg-amber-100 p-2 rounded-full mb-1"><Swords size={18} className="text-amber-600" /></div><span className="text-xs font-bold text-amber-600">出征</span>
              </button>
              <button onClick={startAdventure} disabled={isNight} className="flex-shrink-0 flex flex-col items-center p-2 rounded-xl hover:bg-green-100 text-gray-500 disabled:opacity-50"><div className="bg-green-100 p-2 rounded-full mb-1"><Map size={18} className="text-green-500" /></div><span className="text-xs">探险</span></button>
              <button onClick={toggleLight} className="flex-shrink-0 flex flex-col items-center p-2 rounded-xl hover:bg-gray-200 text-gray-500">
                <div className={`${isNight ? 'bg-yellow-100' : 'bg-slate-200'} p-2 rounded-full mb-1`}>{isNight ? <Sun size={18} className="text-yellow-600" /> : <Moon size={18} className="text-slate-600" />}</div>
                <span className="text-xs">{isNight ? '开灯' : '关灯'}</span>
              </button>
            </div>
          )}
        </div>

        <div className="mt-4 flex justify-center text-gray-300 hover:text-gray-400 cursor-help group relative">
            <Info size={14} className="mr-1" /><span className="text-xs">互动指南</span>
            <div className="absolute bottom-full mb-2 w-56 p-3 bg-gray-800 text-white text-xs rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none text-left z-50">
              • <b>左右滑动</b>底部菜单查看所有互动。<br/>
              • <b>物种多样性</b>：敌人种类繁多，且每次遭遇的同类也会在体型、色号、招式上有所不同。<br/>
              • <b>招式克制</b>：敌人拥有泰山压顶、拉面鞭挞等多种随机起手式，战斗演出每次都有新鲜感。
            </div>
        </div>

      </div>
    </div>
  );
}