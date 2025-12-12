import React, { useState, useEffect, useCallback } from 'react';
import { Play, RotateCcw, Eye, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Lock, Key, Zap, Skull, CheckCircle, Volume2, Settings } from 'lucide-react';
import { LEVELS } from './levels';
import { LevelConfig, Coordinate, GameStatus, DynamicWall } from './types';

const isSameCoord = (c1: Coordinate, c2: Coordinate) => c1.x === c2.x && c1.y === c2.y;

const getWallPositionAtTurn = (wall: DynamicWall, turn: number): Coordinate => {
  return wall.path[turn % wall.path.length];
};

// Sabit yıldız pozisyonları oluştur
const generateStars = () => {
  return Array.from({ length: 100 }).map((_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: 2 + Math.random() * 3,
    delay: Math.random() * 2
  }));
};

const STARS = generateStars();

// Ses efektleri için Audio Context
const audioContext = typeof window !== 'undefined' ? new (window.AudioContext || (window as any).webkitAudioContext)() : null;

// Ses efekti fonksiyonları
const playMoveSound = (volume: number) => {
  if (!audioContext || volume === 0) return;
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.value = 400;
  oscillator.type = 'sine';
  gainNode.gain.setValueAtTime(0.1 * volume, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01 * volume, audioContext.currentTime + 0.1);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.1);
};

const playDeathSound = (volume: number) => {
  if (!audioContext || volume === 0) return;
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(100, audioContext.currentTime + 0.5);
  oscillator.type = 'sawtooth';
  gainNode.gain.setValueAtTime(0.3 * volume, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01 * volume, audioContext.currentTime + 0.5);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.5);
};

const playWinSound = (volume: number) => {
  if (!audioContext || volume === 0) return;
  [0, 0.1, 0.2].forEach((delay, i) => {
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);

    oscillator.frequency.value = 523.25 * (1 + i * 0.5); // C5, E5, G5
    oscillator.type = 'sine';
    gainNode.gain.setValueAtTime(0.2 * volume, audioContext.currentTime + delay);
    gainNode.gain.exponentialRampToValueAtTime(0.01 * volume, audioContext.currentTime + delay + 0.3);

    oscillator.start(audioContext.currentTime + delay);
    oscillator.stop(audioContext.currentTime + delay + 0.3);
  });
};

const playKeySound = (volume: number) => {
  if (!audioContext || volume === 0) return;
  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
  oscillator.frequency.exponentialRampToValueAtTime(1200, audioContext.currentTime + 0.2);
  oscillator.type = 'triangle';
  gainNode.gain.setValueAtTime(0.2 * volume, audioContext.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01 * volume, audioContext.currentTime + 0.2);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.2);
};

export default function App() {
  const [levelIndex, setLevelIndex] = useState(0);
  const [gameState, setGameState] = useState<GameStatus>(GameStatus.PLAYING);

  const [playerPos, setPlayerPos] = useState<Coordinate>({ x: 0, y: 0 });
  const [hasKey, setHasKey] = useState(false);
  const [energy, setEnergy] = useState(0);
  const [turn, setTurn] = useState(0);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [isDying, setIsDying] = useState(false);
  const [showGameOverMenu, setShowGameOverMenu] = useState(false);
  const [stardustParticles, setStardustParticles] = useState<Array<{ id: number, x: number, y: number }>>([]);
  const [musicVolume, setMusicVolume] = useState(0.3);
  const [sfxVolume, setSfxVolume] = useState(0.5);
  const [showSettings, setShowSettings] = useState(false);

  const currentLevel = LEVELS[levelIndex];

  const initLevel = useCallback((index: number) => {
    const level = LEVELS[index];
    setPlayerPos(level.playerStart);
    setHasKey(false);
    setEnergy(level.energyLimit);
    setTurn(0);
    setGameState(GameStatus.PLAYING);
    setIsPreviewMode(false);
    setIsDying(false);
    setShowGameOverMenu(false);
  }, []);

  useEffect(() => {
    initLevel(levelIndex);
  }, [levelIndex, initLevel]);

  // Arka plan müziği
  useEffect(() => {
    if (!audioContext) return;

    let oscillator1: OscillatorNode | null = null;
    let oscillator2: OscillatorNode | null = null;
    let gainNode: GainNode | null = null;
    let isPlaying = false;

    const startMusic = () => {
      if (isPlaying || musicVolume === 0) return;

      oscillator1 = audioContext.createOscillator();
      oscillator2 = audioContext.createOscillator();
      gainNode = audioContext.createGain();

      oscillator1.connect(gainNode);
      oscillator2.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator1.frequency.value = 110; // A2
      oscillator2.frequency.value = 165; // E3
      oscillator1.type = 'sine';
      oscillator2.type = 'sine';

      gainNode.gain.value = 0.15 * musicVolume;

      oscillator1.start();
      oscillator2.start();
      isPlaying = true;
    };

    const stopMusic = () => {
      if (!isPlaying) return;

      if (oscillator1) oscillator1.stop();
      if (oscillator2) oscillator2.stop();
      oscillator1 = null;
      oscillator2 = null;
      gainNode = null;
      isPlaying = false;
    };

    // Volume değiştiğinde gain'i güncelle
    if (musicVolume > 0) {
      if (!isPlaying) {
        startMusic();
      } else if (gainNode) {
        gainNode.gain.value = 0.15 * musicVolume;
      }
    } else {
      stopMusic();
    }

    return () => {
      stopMusic();
    };
  }, [musicVolume]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== GameStatus.PLAYING) return;

      switch (e.key) {
        case 'ArrowUp': handleMove(0, -1); break;
        case 'ArrowDown': handleMove(0, 1); break;
        case 'ArrowLeft': handleMove(-1, 0); break;
        case 'ArrowRight': handleMove(1, 0); break;
        case ' ': // Spacebar toggles preview
          e.preventDefault();
          setIsPreviewMode(true);
          break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === ' ') {
        setIsPreviewMode(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState, playerPos, energy, hasKey, turn]);

  const handleMove = (dx: number, dy: number) => {
    if (gameState !== GameStatus.PLAYING) return;
    if (energy <= 0) {
      setGameState(GameStatus.LOST_ENERGY);
      return;
    }

    const nextPos = { x: playerPos.x + dx, y: playerPos.y + dy };
    const nextTurn = turn + 1;

    if (nextPos.x < 0 || nextPos.x >= currentLevel.gridSize || nextPos.y < 0 || nextPos.y >= currentLevel.gridSize) {
      return;
    }

    const hitStatic = currentLevel.staticWalls.some(w => isSameCoord(w, nextPos));
    if (hitStatic) return;

    const nextWallPositions = currentLevel.dynamicWalls.map(w => getWallPositionAtTurn(w, nextTurn));

    const walkedIntoWall = nextWallPositions.some(wPos => isSameCoord(wPos, nextPos));

    setPlayerPos(nextPos);
    setTurn(nextTurn);
    setEnergy(prev => prev - 1);
    // Hareket sesi
    playMoveSound(sfxVolume);

    // Yıldız tozu efekti - eski pozisyonda partikül bırak
    const particleId = Date.now() + Math.random();
    setStardustParticles(prev => [...prev, { id: particleId, x: playerPos.x, y: playerPos.y }]);
    setTimeout(() => {
      setStardustParticles(prev => prev.filter(p => p.id !== particleId));
    }, 800);

    if (walkedIntoWall) {
      setIsDying(true);
      playDeathSound(sfxVolume);
      setTimeout(() => {
        setGameState(GameStatus.LOST_CRUSHED);
        setShowGameOverMenu(true);
      }, 2000);
      return;
    }

    let keyCollected = hasKey;
    if (!hasKey && isSameCoord(nextPos, currentLevel.keyPos)) {
      setHasKey(true);
      keyCollected = true;
      playKeySound(sfxVolume);
    }

    if (isSameCoord(nextPos, currentLevel.goal)) {
      if (keyCollected) {
        playWinSound(sfxVolume);
        setTimeout(() => {
          setGameState(GameStatus.WON);
          setShowGameOverMenu(true);
        }, 800);
      }
    } else if (energy - 1 === 0) {
      setIsDying(true);
      playDeathSound(sfxVolume);
      setTimeout(() => {
        setGameState(GameStatus.LOST_ENERGY);
        setShowGameOverMenu(true);
      }, 2000);
    }
  };

  const handleNextLevel = () => {
    if (levelIndex < LEVELS.length - 1) {
      setLevelIndex(prev => prev + 1);
    } else {
      setLevelIndex(0);
    }
  };

  const handleRetry = () => {
    initLevel(levelIndex);
  };

  const renderGrid = () => {
    const grid = [];
    const effectiveTurn = isPreviewMode ? turn + 1 : turn;
    const dynamicWallsAtTurn = currentLevel.dynamicWalls.map(w => getWallPositionAtTurn(w, effectiveTurn));

    for (let y = 0; y < currentLevel.gridSize; y++) {
      for (let x = 0; x < currentLevel.gridSize; x++) {
        const currentCell = { x, y };

        const isStaticWall = currentLevel.staticWalls.some(w => isSameCoord(w, currentCell));
        const isDynamicWall = dynamicWallsAtTurn.some(w => isSameCoord(w, currentCell));
        const isPlayer = isSameCoord(playerPos, currentCell);
        const isGoal = isSameCoord(currentLevel.goal, currentCell);
        const isKey = !hasKey && isSameCoord(currentLevel.keyPos, currentCell);

        let cellContent = null;
        let cellClass = `border border-eng-grid relative flex items-center justify-center transition-all duration-200 ease-in-out overflow-hidden`;

        if (isStaticWall) {
          cellClass += `bg-gradient-to-br from-neutral-800 to-neutral-900`;
          cellContent = (
            <div className="w-full h-full relative">
              <div className="absolute inset-0 bg-gradient-to-br from-neutral-700 to-neutral-900 opacity-80" />
              <div className="absolute inset-[2px] bg-gradient-to-tl from-neutral-800 to-neutral-700 border border-neutral-600" />
              <div className="absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-neutral-600/30 to-transparent" />
            </div>
          );
        } else if (isDynamicWall) {
          cellClass += `bg-neutral-950 border-neon-red/70`;
          cellContent = (
            <div className="w-full h-full flex items-center justify-center relative">
              {/* Minimal kırmızı çizgiler */}
              <div className="absolute w-[2px] h-full bg-gradient-to-b from-transparent via-neon-red to-transparent opacity-80" />
              <div className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-neon-red to-transparent opacity-80" />
              {/* Hafif glow */}
              <div className="absolute inset-0 bg-neon-red/5" />
            </div>
          );
        } else {
          cellClass += `bg-transparent`;
        }

        if (isGoal) {
          cellContent = (
            <>
              {cellContent}
              {/* Portal efekti */}
              <div className="absolute w-full h-full flex items-center justify-center">
                {/* Dış halka */}
                <div className={`absolute w-[90%] h-[90%] rounded-full transition-all duration-500 ${hasKey
                  ? 'border-4 border-neon-blue bg-gradient-to-br from-neon-blue/40 to-blue-600/40 shadow-[0_0_40px_rgba(0,240,255,1)] animate-spin'
                  : 'border-2 border-neon-blue/30 bg-gradient-to-br from-neon-blue/10 to-blue-600/10 shadow-[0_0_15px_rgba(0,240,255,0.3)]'
                  }`} style={{ animationDuration: '3s' }} />
                {/* İç halka */}
                <div className={`absolute w-[70%] h-[70%] rounded-full transition-all duration-500 ${hasKey
                  ? 'border-2 border-white/50 bg-gradient-to-tl from-neon-blue/30 to-white/30 animate-spin'
                  : 'border border-neon-blue/20 bg-gradient-to-tl from-neon-blue/5 to-white/5'
                  }`} style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
                {/* Merkez */}
                <div className="absolute flex items-center justify-center">
                  {!hasKey && <Lock size={16} className="text-neon-blue/60 animate-pulse" />}
                  {hasKey && (
                    <div className="relative">
                      <div className="w-4 h-4 rounded-full bg-white animate-ping" />
                      <div className="absolute inset-0 w-4 h-4 rounded-full bg-neon-blue shadow-[0_0_20px_rgba(0,240,255,1)]" />
                    </div>
                  )}
                </div>
              </div>
            </>
          );
        }

        if (isKey) {
          cellContent = (
            <>
              {cellContent}
              {/* Kristal anahtar efekti */}
              <div className="absolute w-full h-full flex items-center justify-center">
                {/* Dış glow */}
                <div className="absolute w-16 h-16 bg-neon-yellow/20 rounded-full blur-2xl animate-pulse" />
                <div className="absolute w-12 h-12 bg-neon-yellow/30 rounded-full blur-xl animate-pulse" style={{ animationDelay: '0.5s' }} />
                {/* Işık hüzmeleri */}
                <div className="absolute w-1 h-full bg-gradient-to-b from-transparent via-neon-yellow/50 to-transparent animate-pulse" />
                <div className="absolute w-full h-1 bg-gradient-to-r from-transparent via-neon-yellow/50 to-transparent animate-pulse" />
                {/* Kristal */}
                <div className="relative">
                  <div className="absolute w-8 h-8 bg-neon-yellow/40 rotate-45 rounded-sm blur-sm" />
                  <Key size={28} className="relative z-10 text-neon-yellow drop-shadow-[0_0_20px_rgba(255,204,0,1)] animate-bounce" style={{ filter: 'drop-shadow(0 0 10px rgba(255,204,0,0.8))' }} />
                </div>
                {/* Parıltı efekti */}
                <div className="absolute w-2 h-2 bg-white rounded-full top-1/4 left-1/4 animate-ping" />
              </div>
            </>
          );
        }

        if (isPlayer) {
          cellContent = (
            <>
              {isGoal && cellContent}
              {/* Sade karakter */}
              <div className="absolute w-full h-full flex items-center justify-center">
                {!isDying && (
                  <>
                    {/* Hafif aura */}
                    <div className="absolute w-[90%] h-[90%] bg-white/5 rounded-full" />
                    {/* Ana karakter - elmas */}
                    <div className="absolute w-3/4 h-3/4 rounded-sm bg-gradient-to-br from-white to-neutral-100 shadow-[0_0_15px_rgba(255,255,255,0.6)] transform rotate-45" />
                    {/* İç highlight */}
                    <div className="absolute w-1/3 h-1/3 rounded-full bg-white/40 blur-sm" />
                  </>
                )}
                {isDying && (
                  <>
                    <div className="absolute w-full h-full bg-neon-red/40 rounded-full animate-ping" />
                    <div className="absolute w-3/4 h-3/4 bg-gradient-to-br from-neon-red to-red-800 rounded-sm transform rotate-45 scale-150 opacity-0 transition-all duration-500 shadow-[0_0_40px_rgba(255,42,42,1)]" />
                  </>
                )}
              </div>
            </>
          );
        }

        grid.push(
          <div key={`${x}-${y}`} className={cellClass} style={{ height: '100%' }}>
            {cellContent}
          </div>
        );
      }
    }
    return grid;
  };

  return (
    <div className={`min-h-screen text-eng-white font-mono flex flex-col items-center justify-center py-6 px-4 selection:bg-neon-blue selection:text-black overflow-hidden relative ${isPreviewMode ? 'brightness-125' : ''}`}>

      {/* Uzay arka planı - Yıldızlar */}
      <div className="stars">
        {STARS.map((star) => (
          <div
            key={star.id}
            className="star"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              animationDuration: `${star.duration}s`,
              animationDelay: `${star.delay}s`
            }}
          />
        ))}
      </div>

      {isPreviewMode && <div className="scanlines"></div>}

      {isDying && (
        <div className="absolute inset-0 z-40 bg-neon-red/40 animate-pulse pointer-events-none"
          style={{ animation: 'pulse 0.5s ease-in-out 3' }} />
      )}

      <div className="z-10 w-full max-w-md mb-4 flex justify-between items-end border-b-2 border-neutral-800 pb-3">
        <div>
          <h1 className="text-xs text-neutral-600 tracking-[0.3em] uppercase mb-1">Temporal Maze</h1>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-neon-blue to-blue-400 bg-clip-text text-transparent">{currentLevel.name}</h2>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowSettings(!showSettings)}
            className="p-2 rounded-lg border border-neutral-800 bg-neutral-900/50 hover:bg-neutral-800 transition-all"
            title="Ses Ayarları"
          >
            <Volume2 size={18} className="text-neon-blue" />
          </button>
          <div className="text-right">
            <div className="text-[10px] text-neutral-600 tracking-wider">LEVEL</div>
            <div className="text-3xl font-bold bg-gradient-to-br from-white to-neutral-400 bg-clip-text text-transparent">{currentLevel.id < 10 ? '0' : ''}{currentLevel.id}</div>
          </div>
        </div>
      </div>

      {/* Ses Ayarları Paneli */}
      {showSettings && (
        <div className="z-20 w-full max-w-md mb-4 p-4 rounded-lg border-2 border-neutral-800 bg-gradient-to-br from-neutral-900/95 to-neutral-950/95 backdrop-blur-sm">
          <div className="flex items-center gap-2 mb-4">
            <Settings size={16} className="text-neon-blue" />
            <h3 className="text-sm font-bold text-white tracking-wider">SES AYARLARI</h3>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs text-neutral-400">Müzik</label>
                <span className="text-xs text-neon-blue font-bold">{Math.round(musicVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={musicVolume}
                onChange={(e) => setMusicVolume(parseFloat(e.target.value))}
                className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs text-neutral-400">Efekt Sesleri</label>
                <span className="text-xs text-neon-blue font-bold">{Math.round(sfxVolume * 100)}%</span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={sfxVolume}
                onChange={(e) => setSfxVolume(parseFloat(e.target.value))}
                className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>
        </div>
      )}

      <div className="z-10 w-full max-w-md grid grid-cols-3 gap-3 mb-5">
        <div className={`relative overflow-hidden rounded-lg border-2 p-3 flex flex-col items-center justify-center transition-all duration-300 ${energy <= 3
          ? 'bg-gradient-to-br from-red-950/50 to-red-900/30 border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.3)]'
          : 'bg-gradient-to-br from-neutral-900/80 to-neutral-950/50 border-neutral-800 hover:border-neutral-700'
          }`}>
          <div className="flex items-center gap-2 mb-2">
            <Zap size={16} className={energy <= 3 ? "text-red-400 animate-pulse" : "text-neon-yellow"} />
            <span className="text-[10px] text-neutral-500 tracking-wider">ENERJİ</span>
          </div>
          <span className={`text-3xl font-bold ${energy <= 3 ? "text-red-400 animate-pulse" : "text-white"
            }`}>{energy}</span>
        </div>

        <div className={`relative overflow-hidden rounded-lg border-2 p-4 flex flex-col items-center justify-center transition-all duration-300 ${hasKey
          ? 'bg-gradient-to-br from-yellow-950/50 to-yellow-900/30 border-neon-yellow/50 shadow-[0_0_20px_rgba(255,204,0,0.3)]'
          : 'bg-gradient-to-br from-neutral-900/80 to-neutral-950/50 border-neutral-800 hover:border-neutral-700'
          }`}>
          <div className="flex items-center gap-2 mb-2">
            <Key size={16} className={hasKey ? "text-neon-yellow" : "text-neutral-600"} />
            <span className="text-[10px] text-neutral-500 tracking-wider">ANAHTAR</span>
          </div>
          <span className={`text-lg font-bold ${hasKey ? "text-neon-yellow" : "text-neutral-600"
            }`}>
            {hasKey ? "ALINDI" : "EKSİK"}
          </span>
        </div>

        <div className="relative overflow-hidden rounded-lg border-2 border-neutral-800 bg-gradient-to-br from-neutral-900/80 to-neutral-950/50 p-4 flex flex-col items-center justify-center hover:border-neutral-700 transition-all duration-300">
          <div className="flex items-center gap-2 mb-2">
            <RotateCcw size={16} className="text-neon-blue" />
            <span className="text-[10px] text-neutral-500 tracking-wider">DÖNGÜ</span>
          </div>
          <span className="text-3xl font-bold text-white">{turn}</span>
        </div>
      </div>

      <div className="z-10 relative">
        {isPreviewMode && (
          <div className="absolute -top-8 left-0 right-0 text-center text-neon-blue text-sm font-bold tracking-widest animate-pulse">
            &gt;&gt; SİMÜLASYON (T+1) AKTİF &lt;&lt;
          </div>
        )}

        <div
          className={`grid gap-1.5 bg-gradient-to-br from-neutral-950 to-black border-2 p-2 transition-all duration-300 ${isPreviewMode
            ? 'border-neon-blue shadow-[0_0_40px_rgba(0,240,255,0.5)]'
            : 'border-neutral-800 shadow-[0_0_20px_rgba(255,255,255,0.1)]'
            }`}
          style={{
            gridTemplateColumns: `repeat(${currentLevel.gridSize}, minmax(0, 1fr))`,
            width: 'min(85vw, 420px)',
            height: 'min(85vw, 420px)'
          }}
        >
          {renderGrid()}

          {/* Yıldız tozu partikülleri */}
          {stardustParticles.map(particle => {
            const cellSize = 420 / currentLevel.gridSize;
            return (
              <div
                key={particle.id}
                className="stardust"
                style={{
                  left: `${particle.x * cellSize + cellSize / 2}px`,
                  top: `${particle.y * cellSize + cellSize / 2}px`,
                }}
              />
            );
          })}
        </div>
      </div>



      <div className="mt-4 text-neutral-500 text-xs text-center w-full max-w-md space-y-1 z-10">
        <p className="text-neon-blue font-semibold tracking-wider text-sm">{currentLevel.description}</p>
        <p className="text-neutral-600 text-[10px]">OK TUŞLARI: Hareket | SPACE: Önizleme</p>
      </div>

      {(gameState !== GameStatus.PLAYING && showGameOverMenu) && (
        <div className="absolute inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-6 animate-in fade-in duration-300">
          <div className="border border-white w-full max-w-sm p-8 bg-black relative">

            <div className="absolute top-0 left-0 w-2 h-2 bg-white" />
            <div className="absolute top-0 right-0 w-2 h-2 bg-white" />
            <div className="absolute bottom-0 left-0 w-2 h-2 bg-white" />
            <div className="absolute bottom-0 right-0 w-2 h-2 bg-white" />

            {gameState === GameStatus.WON ? (
              <div className="text-center space-y-6">
                <CheckCircle size={48} className="mx-auto text-neon-blue" />
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">GÖREV BAŞARILI</h2>
                  <p className="text-neutral-400 text-sm">Zaman döngüsü stabilize edildi.</p>
                </div>
                <button
                  onClick={handleNextLevel}
                  className="w-full bg-white text-black font-bold py-3 hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2"
                >
                  <Play size={16} />
                  SONRAKİ SEVİYE
                </button>
              </div>
            ) : (
              <div className="text-center space-y-6">
                <Skull size={48} className="mx-auto text-neon-red" />
                <div>
                  <h2 className="text-2xl font-bold text-neon-red mb-2">BAĞLANTI KOPTU</h2>
                  <p className="text-neutral-400 text-sm">
                    {gameState === GameStatus.LOST_CRUSHED ? "Duvarlar tarafından ezildin." : "Enerji tükendi."}
                  </p>
                </div>
                <button
                  onClick={handleRetry}
                  className="w-full border border-white text-white font-bold py-3 hover:bg-white hover:text-black transition-colors flex items-center justify-center gap-2"
                >
                  <RotateCcw size={16} />
                  SİSTEMİ YENİDEN BAŞLAT
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}