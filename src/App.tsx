/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Sparkles, Play, Settings, Trophy, Palette, Volume2, VolumeX, 
  RotateCcw, Shield, Zap, Heart, Star, Cloud, Rocket, Crown, 
  Activity, Sliders, ChevronRight, HelpCircle, Flame, Music
} from 'lucide-react';

// --- SOUND EFFECTS (Web Audio API Synthesizer) ---
class SoundManager {
  ctx: AudioContext | null = null;
  enabled: boolean = true;

  constructor() {
    // AudioContext will be initialized on first user gesture
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  playJump() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(300, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, this.ctx.currentTime + 0.2);
    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.2);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.2);
  }

  playCollect() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.setValueAtTime(900, this.ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.25);
  }

  playHit() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.3);
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.01, this.ctx.currentTime + 0.3);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.3);
  }

  playPowerup() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const notes = [440, 554, 659, 880];
    notes.forEach((freq, idx) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.ctx!.currentTime + idx * 0.08);
      gain.gain.setValueAtTime(0.1, this.ctx!.currentTime + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.01, this.ctx!.currentTime + idx * 0.08 + 0.15);
      osc.connect(gain);
      gain.connect(this.ctx!.destination);
      osc.start(this.ctx!.currentTime + idx * 0.08);
      osc.stop(this.ctx!.currentTime + idx * 0.08 + 0.15);
    });
  }
}

const soundManager = new SoundManager();

// --- TYPES & DATA ---
interface PoodleConfig {
  breed: string;
  color: string;
  accessory: string;
  vehicle: string;
}

interface WorldConfig {
  id: string;
  name: string;
  bgColor: string;
  groundColor: string;
  obstacleType: string;
  particleColor: string;
  description: string;
}

const WORLDS: WorldConfig[] = [
  {
    id: 'candy',
    name: 'Candy Cloud Kingdom',
    bgColor: 'from-pink-400 via-purple-300 to-indigo-500',
    groundColor: 'bg-gradient-to-r from-pink-500 to-purple-600',
    obstacleType: 'Gummy Bear',
    particleColor: '#ff77a9',
    description: 'Sweet marshmallow clouds and giant gummy bears floating in the pastel sky.'
  },
  {
    id: 'starry',
    name: 'Starry Moonlit Meadow',
    bgColor: 'from-indigo-900 via-purple-900 to-blue-950',
    groundColor: 'bg-gradient-to-r from-indigo-800 to-slate-900',
    obstacleType: 'Sleepy Meteor',
    particleColor: '#ffd700',
    description: 'Starlit hills where shooting stars bounce and glowing fireflies light the path.'
  },
  {
    id: 'rainbow',
    name: 'Rainbow Crystal Valley',
    bgColor: 'from-cyan-400 via-teal-300 to-emerald-500',
    groundColor: 'bg-gradient-to-r from-emerald-600 to-teal-700',
    obstacleType: 'Crystal Spike',
    particleColor: '#00ffff',
    description: 'Vibrant prismatic arches and sparkling diamond rivers.'
  },
  {
    id: 'cyber',
    name: 'Neon Cyber Arcade (Canary)',
    bgColor: 'from-violet-950 via-fuchsia-950 to-slate-950',
    groundColor: 'bg-gradient-to-r from-fuchsia-800 via-purple-900 to-cyan-900',
    obstacleType: 'Glitch Block',
    particleColor: '#ff00ff',
    description: 'Experimental canary grid realm with neon synthwave aesthetics and holographic obstacles.'
  }
];

const BREEDS = [
  { id: 'standard', name: 'Royal Poodle', icon: '🐩' },
  { id: 'teacup', name: 'Teacup Fluff', icon: '🐶' },
  { id: 'cyber', name: 'Cyber Poodle 3000', icon: '🤖' },
  { id: 'golden', name: 'Golden Star Poodle', icon: '✨' }
];

const ACCESSORIES = [
  { id: 'none', name: 'Natural Fluff', icon: '✂️' },
  { id: 'tiara', name: 'Princess Tiara', icon: '👑' },
  { id: 'goggles', name: 'Pilot Goggles', icon: '🥽' },
  { id: 'bow', name: 'Silk Bowtie', icon: '🎀' },
  { id: 'cape', name: 'Superhero Cape', icon: '🦸' }
];

const VEHICLES = [
  { id: 'cloud', name: 'Cloud Scooter', icon: '☁️' },
  { id: 'balloon', name: 'Star Balloon', icon: '🎈' },
  { id: 'skateboard', name: 'Rainbow Skateboard', icon: '🛹' },
  { id: 'rocket', name: 'Rocket Poodle Kart', icon: '🚀' }
];

export default function App() {
  // Navigation State
  const [screen, setScreen] = useState<'menu' | 'playing' | 'customize' | 'trophy' | 'sandbox'>('menu');
  
  // Game Configuration
  const [config, setConfig] = useState<PoodleConfig>({
    breed: 'standard',
    color: '#ffb6c1',
    accessory: 'tiara',
    vehicle: 'cloud'
  });
  const [selectedWorld, setSelectedWorld] = useState<WorldConfig>(WORLDS[0]);
  const [soundOn, setSoundOn] = useState<boolean>(true);

  // Canary Experimental Settings
  const [canarySettings, setCanarySettings] = useState({
    gravity: 1.0,
    speedMultiplier: 1.0,
    invincible: false,
    infiniteBoost: false,
    obstacleDensity: 1.0,
    customMod: 'Standard Experimental Flow'
  });

  // Game Stats & High Scores
  const [highScores, setHighScores] = useState<Record<string, number>>({
    candy: 1250,
    starry: 980,
    rainbow: 1540,
    cyber: 2100
  });

  // Active Game State
  const [score, setScore] = useState<number>(0);
  const [bones, setBones] = useState<number>(0);
  const [lives, setLives] = useState<number>(3);
  const [boostActive, setBoostActive] = useState<boolean>(false);
  const [boostTimer, setBoostTimer] = useState<number>(0);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  // Canvas / Physics Refs
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const requestRef = useRef<number>(0);

  // Poodle Physics State inside game loop
  const gameState = useRef({
    poodleY: 250,
    poodleVelocityY: 0,
    isJumping: false,
    groundY: 340,
    obstacles: [] as { x: number; y: number; width: number; height: number; type: string; passed: boolean }[],
    collectibles: [] as { x: number; y: number; type: 'bone' | 'star' | 'potion'; collected: boolean }[],
    particles: [] as { x: number; y: number; vx: number; vy: number; color: string; life: number }[],
    distance: 0,
    frameCounter: 0
  });

  // Toggle Sound
  const toggleSound = () => {
    soundManager.enabled = !soundOn;
    setSoundOn(!soundOn);
  };

  // Start Game
  const startGame = () => {
    soundManager.init();
    setScore(0);
    setBones(0);
    setLives(3);
    setIsGameOver(false);
    setIsPaused(false);
    setScreen('playing');

    // Reset physics
    gameState.current = {
      poodleY: 250,
      poodleVelocityY: 0,
      isJumping: false,
      groundY: 340,
      obstacles: [],
      collectibles: [],
      particles: [],
      distance: 0,
      frameCounter: 0
    };
  };

  // Jump Action
  const triggerJump = useCallback(() => {
    if (screen !== 'playing' || isGameOver || isPaused) return;
    if (!gameState.current.isJumping || canarySettings.infiniteBoost) {
      soundManager.playJump();
      gameState.current.poodleVelocityY = -11 * Math.sqrt(canarySettings.gravity);
      gameState.current.isJumping = true;

      // Add jump particles
      for (let i = 0; i < 6; i++) {
        gameState.current.particles.push({
          x: 100,
          y: gameState.current.poodleY + 40,
          vx: (Math.random() - 0.5) * 4,
          vy: Math.random() * -3,
          color: selectedWorld.particleColor,
          life: 1.0
        });
      }
    }
  }, [screen, isGameOver, isPaused, canarySettings, selectedWorld]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        e.preventDefault();
        triggerJump();
      } else if (e.code === 'KeyP') {
        setIsPaused(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [triggerJump]);

  // Main Game Loop
  useEffect(() => {
    if (screen !== 'playing' || isPaused || isGameOver) return;

    let lastTime = performance.now();

    const updateGame = (time: number) => {
      const dt = (time - lastTime) / 1000;
      lastTime = time;

      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const state = gameState.current;
      state.frameCounter++;

      // Physics update
      const gravity = 0.6 * canarySettings.gravity;
      state.poodleVelocityY += gravity;
      state.poodleY += state.poodleVelocityY;

      // Ground collision
      if (state.poodleY >= state.groundY) {
        state.poodleY = state.groundY;
        state.poodleVelocityY = 0;
        state.isJumping = false;
      }

      // Spawning obstacles & collectibles
      const spawnRate = Math.max(40, Math.floor(100 / canarySettings.obstacleDensity));
      if (state.frameCounter % spawnRate === 0) {
        const type = Math.random() > 0.4 ? selectedWorld.obstacleType : 'SpecialHazard';
        state.obstacles.push({
          x: canvas.width + 50,
          y: state.groundY - 35,
          width: 40,
          height: 40,
          type,
          passed: false
        });
      }

      if (state.frameCounter % 75 === 0) {
        const itemType = Math.random() > 0.7 ? 'star' : (Math.random() > 0.5 ? 'potion' : 'bone');
        state.collectibles.push({
          x: canvas.width + 50,
          y: state.groundY - 90 - Math.random() * 80,
          type: itemType,
          collected: false
        });
      }

      // Move obstacles
      const worldSpeed = (5 + state.distance * 0.0005) * canarySettings.speedMultiplier;
      state.distance += worldSpeed * 0.2;

      state.obstacles.forEach(obs => {
        obs.x -= worldSpeed;
      });
      state.collectibles.forEach(item => {
        item.x -= worldSpeed;
      });

      // Filter out off-screen objects
      state.obstacles = state.obstacles.filter(obs => obs.x > -60);
      state.collectibles = state.collectibles.filter(item => item.x > -60);

      // Check collisions with obstacles
      const poodleBox = { x: 80, y: state.poodleY, width: 45, height: 45 };
      state.obstacles.forEach(obs => {
        if (!obs.passed && obs.x < poodleBox.x + poodleBox.width && obs.x + obs.width > poodleBox.x &&
            obs.y < poodleBox.y + poodleBox.height && obs.y + obs.height > poodleBox.y) {
          obs.passed = true;
          if (!canarySettings.invincible) {
            soundManager.playHit();
            setLives(prev => {
              const nextLives = prev - 1;
              if (nextLives <= 0) {
                setIsGameOver(true);
              }
              return nextLives;
            });
          }
        }
      });

      // Check collectibles
      state.collectibles.forEach(item => {
        if (!item.collected && Math.abs(item.x - poodleBox.x) < 40 && Math.abs(item.y - poodleBox.y) < 40) {
          item.collected = true;
          soundManager.playCollect();
          if (item.type === 'bone') {
            setBones(b => b + 1);
            setNScore(50);
          } else if (item.type === 'star') {
            setBones(b => b + 3);
            setNScore(150);
          } else if (item.type === 'potion') {
            soundManager.playPowerup();
            setBoostActive(true);
            setBoostTimer(5);
          }
        }
      });

      // Update score continuously
      setScore(Math.floor(state.distance));

      // --- RENDER ---
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw background clouds / stars
      ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
      for (let i = 0; i < 5; i++) {
        const cx = (state.frameCounter * 0.5 + i * 180) % (canvas.width + 100) - 50;
        ctx.beginPath();
        ctx.arc(cx, 80 + (i * 30) % 100, 25, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw ground
      ctx.fillStyle = selectedWorld.id === 'cyber' ? '#1e1b4b' : '#ec4899';
      ctx.fillRect(0, state.groundY + 45, canvas.width, canvas.height - state.groundY);

      // Draw obstacles
      state.obstacles.forEach(obs => {
        ctx.fillStyle = selectedWorld.id === 'cyber' ? '#f43f5e' : '#db2777';
        ctx.beginPath();
        ctx.roundRect(obs.x, obs.y, obs.width, obs.height, 10);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.font = '16px sans-serif';
        ctx.fillText(selectedWorld.id === 'cyber' ? '👾' : '🍬', obs.x + 8, obs.y + 26);
      });

      // Draw collectibles
      state.collectibles.forEach(item => {
        if (item.collected) return;
        ctx.font = '22px sans-serif';
        const icon = item.type === 'bone' ? '🦴' : (item.type === 'star' ? '⭐' : '🧪');
        ctx.fillText(icon, item.x, item.y + 25);
      });

      // Draw Poodle Rider
      ctx.save();
      ctx.translate(poodleBox.x + poodleBox.width / 2, poodleBox.y + poodleBox.height / 2);
      if (state.isJumping) {
        ctx.rotate(-0.15);
      }
      
      // Poodle body
      ctx.fillStyle = config.color;
      ctx.beginPath();
      ctx.ellipse(0, 0, 24, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      // Head
      ctx.beginPath();
      ctx.arc(16, -10, 14, 0, Math.PI * 2);
      ctx.fill();

      // Poodle ears & fluffy floof
      ctx.fillStyle = config.color;
      ctx.beginPath();
      ctx.arc(12, -20, 8, 0, Math.PI * 2);
      ctx.arc(22, -18, 8, 0, Math.PI * 2);
      ctx.fill();

      // Accessory
      ctx.font = '16px sans-serif';
      if (config.accessory === 'tiara') ctx.fillText('👑', 8, -32);
      if (config.accessory === 'goggles') ctx.fillText('🥽', 10, -16);
      if (config.accessory === 'bow') ctx.fillText('🎀', 6, -24);
      if (config.accessory === 'cape') ctx.fillText('🦸', -18, -5);

      // Vehicle
      ctx.font = '20px sans-serif';
      const vehIcon = config.vehicle === 'cloud' ? '☁️' : (config.vehicle === 'balloon' ? '🎈' : (config.vehicle === 'skateboard' ? '🛹' : '🚀'));
      ctx.fillText(vehIcon, -12, 22);

      ctx.restore();

      requestRef.current = requestAnimationFrame(updateGame);
    };

    requestRef.current = requestAnimationFrame(updateGame);
    return () => cancelAnimationFrame(requestRef.current);
  }, [screen, isPaused, isGameOver, selectedWorld, canarySettings, config]);

  const setNScore = (val: number) => {
    setScore(s => s + val);
  };

  return (
    <div className={`min-h-screen bg-gradient-to-br ${selectedWorld.bgColor} text-white font-sans flex flex-col items-center justify-between p-4 md:p-6 transition-colors duration-700 select-none overflow-x-hidden`}>
      
      {/* HEADER BAR */}
      <header className="w-full max-w-5xl flex items-center justify-between bg-black/30 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20 shadow-xl z-20">
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setScreen('menu')}>
          <div className="bg-gradient-to-tr from-pink-500 to-purple-500 p-2.5 rounded-xl shadow-lg flex items-center justify-center text-2xl">
            🐩
          </div>
          <div>
            <h1 className="text-xl md:text-2xl font-black tracking-wider bg-gradient-to-r from-pink-200 via-white to-purple-200 bg-clip-text text-transparent">
              Poodle Ride Adventure
            </h1>
            <span className="text-xs uppercase tracking-widest bg-yellow-400 text-black px-2 py-0.5 rounded-full font-bold">
              Canary Edition 🧪
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button 
            onClick={toggleSound}
            className="p-2.5 bg-white/10 hover:bg-white/25 rounded-xl transition-all border border-white/20 flex items-center justify-center text-white"
            title="Toggle Sound"
          >
            {soundOn ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>
          <button 
            onClick={() => setScreen('sandbox')}
            className="hidden md:flex items-center space-x-1.5 px-4 py-2.5 bg-amber-500/80 hover:bg-amber-600 rounded-xl transition-all font-bold text-sm shadow-lg border border-amber-300/40"
          >
            <Sliders size={18} />
            <span>Canary Lab</span>
          </button>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="w-full max-w-5xl flex-1 flex flex-col items-center justify-center my-6 z-10">

        {/* SCREEN: MENU */}
        {screen === 'menu' && (
          <div className="w-full max-w-2xl bg-black/40 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl flex flex-col items-center text-center animate-fadeIn">
            <div className="relative mb-6">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 blur-md opacity-75 animate-pulse"></div>
              <div className="relative bg-white/10 p-6 rounded-3xl border border-white/20 text-6xl shadow-inner">
                🐩✨
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-extrabold mb-3">
              Ready for Magical Realms?
            </h2>
            <p className="text-pink-200 text-sm md:text-base max-w-md mb-8">
              Hop across candy clouds, collect starry bones, and experience the bleeding-edge Canary sandbox physics!
            </p>

            {/* WORLD SELECTOR */}
            <div className="w-full mb-6">
              <label className="text-xs uppercase tracking-wider text-pink-300 font-semibold mb-2 block">
                Select Realm World
              </label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {WORLDS.map(w => (
                  <button
                    key={w.id}
                    onClick={() => setSelectedWorld(w)}
                    className={`p-3 rounded-2xl border text-left transition-all flex flex-col justify-between ${selectedWorld.id === w.id ? 'bg-pink-600/50 border-pink-300 shadow-lg scale-105' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                  >
                    <span className="text-xs font-bold text-pink-200">{w.name}</span>
                    <span className="text-xs text-white/70 mt-1 line-clamp-1">{w.description}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* MAIN ACTIONS */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
              <button
                onClick={startGame}
                className="py-4 px-6 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-2xl font-black text-lg shadow-xl flex items-center justify-center space-x-2 border border-pink-300/40 transform hover:-translate-y-0.5 transition-all"
              >
                <Play size={22} fill="currentColor" />
                <span>Launch Ride</span>
              </button>
              
              <button
                onClick={() => setScreen('customize')}
                className="py-4 px-6 bg-white/10 hover:bg-white/20 rounded-2xl font-bold text-base flex items-center justify-center space-x-2 border border-white/20 transition-all"
              >
                <Palette size={20} />
                <span>Poodle Garage</span>
              </button>

              <button
                onClick={() => setScreen('sandbox')}
                className="py-4 px-6 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 rounded-2xl font-bold text-base flex items-center justify-center space-x-2 border border-amber-500/30 transition-all md:hidden"
              >
                <Sliders size={20} />
                <span>Canary Lab</span>
              </button>

              <button
                onClick={() => setScreen('trophy')}
                className="py-4 px-6 bg-white/10 hover:bg-white/20 rounded-2xl font-bold text-base flex items-center justify-center space-x-2 border border-white/20 transition-all"
              >
                <Trophy size={20} />
                <span>Trophy Room</span>
              </button>
            </div>
          </div>
        )}

        {/* SCREEN: PLAYING / GAME */}
        {screen === 'playing' && (
          <div className="w-full max-w-4xl flex flex-col items-center animate-fadeIn">
            {/* HUD */}
            <div className="w-full flex items-center justify-between bg-black/40 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20 mb-4 shadow-lg">
              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2">
                  <span className="text-pink-300 text-sm font-bold uppercase tracking-wider">Score:</span>
                  <span className="text-xl font-black text-white">{score}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-yellow-300 text-sm font-bold uppercase tracking-wider">Bones:</span>
                  <span className="text-xl font-black text-yellow-300">🦴 {bones}</span>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-1">
                  {Array.from({ length: 3 }).map((_, i) => (
                    <Heart 
                      key={i} 
                      size={20} 
                      className={i < lives ? 'text-red-500 fill-red-500' : 'text-white/30'} 
                    />
                  ))}
                </div>
                <button 
                  onClick={() => setIsPaused(!isPaused)}
                  className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-bold border border-white/20"
                >
                  {isPaused ? 'Resume' : 'Pause'}
                </button>
              </div>
            </div>

            {/* CANVAS CONTAINER */}
            <div className="relative w-full aspect-[2/1] rounded-3xl overflow-hidden shadow-2xl border-2 border-white/30 bg-gradient-to-b from-indigo-950 via-purple-900 to-pink-900">
              <canvas
                ref={canvasRef}
                width={800}
                height={400}
                onClick={triggerJump}
                className="w-full h-full cursor-pointer touch-none"
              />

              {/* JUMP INSTRUCTION OVERLAY */}
              <div className="absolute bottom-4 right-4 pointer-events-none bg-black/40 backdrop-blur-sm px-4 py-2 rounded-xl border border-white/20 text-xs font-semibold text-pink-200">
                Tap / Space to Jump 🐾
              </div>

              {/* PAUSE OVERLAY */}
              {isPaused && (
                <div className="absolute inset-0 bg-black/70 backdrop-blur-md flex flex-col items-center justify-center z-30">
                  <h3 className="text-3xl font-black mb-4">Game Paused</h3>
                  <div className="flex space-x-4">
                    <button
                      onClick={() => setIsPaused(false)}
                      className="px-6 py-3 bg-pink-500 hover:bg-pink-600 rounded-xl font-bold shadow-lg"
                    >
                      Resume Ride
                    </button>
                    <button
                      onClick={() => setScreen('menu')}
                      className="px-6 py-3 bg-white/20 hover:bg-white/30 rounded-xl font-bold"
                    >
                      Main Menu
                    </button>
                  </div>
                </div>
              )}

              {/* GAME OVER OVERLAY */}
              {isGameOver && (
                <div className="absolute inset-0 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center z-30 animate-fadeIn">
                  <div className="bg-white/10 p-8 rounded-3xl border border-white/20 text-center shadow-2xl max-w-md w-full">
                    <h3 className="text-3xl font-black text-pink-300 mb-2">Adventure Over!</h3>
                    <p className="text-white/80 text-sm mb-6">Your poodle had an amazing journey through {selectedWorld.name}.</p>
                    
                    <div className="bg-black/30 p-4 rounded-2xl mb-6 flex justify-around border border-white/10">
                      <div>
                        <div className="text-xs text-white/60">Final Score</div>
                        <div className="text-2xl font-black text-white">{score}</div>
                      </div>
                      <div>
                        <div className="text-xs text-white/60">Bones Collected</div>
                        <div className="text-2xl font-black text-yellow-300">🦴 {bones}</div>
                      </div>
                    </div>

                    <div className="flex space-x-3">
                      <button
                        onClick={startGame}
                        className="flex-1 py-3 bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 rounded-xl font-bold shadow-lg flex items-center justify-center space-x-2"
                      >
                        <RotateCcw size={18} />
                        <span>Ride Again</span>
                      </button>
                      <button
                        onClick={() => setScreen('menu')}
                        className="flex-1 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold border border-white/20"
                      >
                        Menu
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* MOBILE JUMP BUTTON */}
            <div className="w-full mt-4 md:hidden">
              <button
                onClick={triggerJump}
                className="w-full py-5 bg-gradient-to-r from-pink-500 to-purple-600 rounded-2xl font-black text-xl shadow-xl active:scale-95 transition-transform"
              >
                🐾 JUMP! 🐾
              </button>
            </div>
          </div>
        )}

        {/* SCREEN: CUSTOMIZE (GARAGE) */}
        {screen === 'customize' && (
          <div className="w-full max-w-3xl bg-black/40 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black flex items-center space-x-2">
                <Palette className="text-pink-400" />
                <span>Poodle Customization Garage</span>
              </h2>
              <button 
                onClick={() => setScreen('menu')}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold border border-white/20"
              >
                Back to Menu
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* PREVIEW BOX */}
              <div className="bg-black/30 p-6 rounded-2xl border border-white/10 flex flex-col items-center justify-center relative">
                <div className="text-7xl mb-4 animate-bounce">
                  🐩
                </div>
                <div className="text-lg font-bold text-pink-200">
                  {BREEDS.find(b => b.id === config.breed)?.name}
                </div>
                <div className="text-xs text-white/60 mt-1">
                  Accessory: {ACCESSORIES.find(a => a.id === config.accessory)?.name}
                </div>
                <div className="text-xs text-white/60">
                  Vehicle: {VEHICLES.find(v => v.id === config.vehicle)?.name}
                </div>
              </div>

              {/* OPTIONS */}
              <div className="space-y-4">
                <div>
                  <label className="text-xs uppercase tracking-wider text-pink-300 font-semibold mb-2 block">
                    Poodle Breed
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {BREEDS.map(b => (
                      <button
                        key={b.id}
                        onClick={() => setConfig(c => ({ ...c, breed: b.id }))}
                        className={`p-3 rounded-xl border text-sm font-semibold flex items-center space-x-2 ${config.breed === b.id ? 'bg-pink-600 border-pink-300 shadow-md' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                      >
                        <span>{b.icon}</span>
                        <span>{b.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-pink-300 font-semibold mb-2 block">
                    Magical Accessory
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {ACCESSORIES.map(a => (
                      <button
                        key={a.id}
                        onClick={() => setConfig(c => ({ ...c, accessory: a.id }))}
                        className={`p-2.5 rounded-xl border text-xs font-semibold flex flex-col items-center justify-center ${config.accessory === a.id ? 'bg-purple-600 border-purple-300 shadow-md' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                      >
                        <span className="text-lg mb-1">{a.icon}</span>
                        <span>{a.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-wider text-pink-300 font-semibold mb-2 block">
                    Ride Vehicle
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {VEHICLES.map(v => (
                      <button
                        key={v.id}
                        onClick={() => setConfig(c => ({ ...c, vehicle: v.id }))}
                        className={`p-3 rounded-xl border text-xs font-semibold flex items-center space-x-2 ${config.vehicle === v.id ? 'bg-cyan-600 border-cyan-300 shadow-md' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}
                      >
                        <span>{v.icon}</span>
                        <span>{v.name}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SCREEN: CANARY LAB (SANDBOX) */}
        {screen === 'sandbox' && (
          <div className="w-full max-w-2xl bg-black/40 backdrop-blur-xl border border-amber-500/30 rounded-3xl p-8 shadow-2xl animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-3">
                <div className="bg-amber-500 text-black p-2 rounded-xl font-bold">
                  🧪
                </div>
                <div>
                  <h2 className="text-2xl font-black text-amber-300">Canary Lab Sandbox</h2>
                  <p className="text-xs text-white/70">Experimental physics & real-time game tweaks</p>
                </div>
              </div>
              <button 
                onClick={() => setScreen('menu')}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold border border-white/20"
              >
                Back
              </button>
            </div>

            <div className="space-y-6">
              {/* GRAVITY SLIDER */}
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-amber-200">Gravity Scale</span>
                  <span className="text-sm font-mono bg-amber-500/20 px-2 py-0.5 rounded text-amber-300">{canarySettings.gravity}x</span>
                </div>
                <input 
                  type="range" 
                  min="0.2" 
                  max="2.5" 
                  step="0.1"
                  value={canarySettings.gravity}
                  onChange={e => setCanarySettings(s => ({ ...s, gravity: parseFloat(e.target.value) }))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              {/* SPEED SLIDER */}
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-amber-200">World Speed Multiplier</span>
                  <span className="text-sm font-mono bg-amber-500/20 px-2 py-0.5 rounded text-amber-300">{canarySettings.speedMultiplier}x</span>
                </div>
                <input 
                  type="range" 
                  min="0.5" 
                  max="3.0" 
                  step="0.1"
                  value={canarySettings.speedMultiplier}
                  onChange={e => setCanarySettings(s => ({ ...s, speedMultiplier: parseFloat(e.target.value) }))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              {/* OBSTACLE DENSITY */}
              <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-bold text-amber-200">Obstacle Density</span>
                  <span className="text-sm font-mono bg-amber-500/20 px-2 py-0.5 rounded text-amber-300">{canarySettings.obstacleDensity}x</span>
                </div>
                <input 
                  type="range" 
                  min="0.5" 
                  max="2.0" 
                  step="0.1"
                  value={canarySettings.obstacleDensity}
                  onChange={e => setCanarySettings(s => ({ ...s, obstacleDensity: parseFloat(e.target.value) }))}
                  className="w-full accent-amber-400 cursor-pointer"
                />
              </div>

              {/* TOGGLES */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setCanarySettings(s => ({ ...s, invincible: !s.invincible }))}
                  className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${canarySettings.invincible ? 'bg-emerald-600/50 border-emerald-300 text-white' : 'bg-white/5 border-white/10 text-white/70'}`}
                >
                  <span className="font-bold text-sm">God Mode (Invincible)</span>
                  <span className="text-lg">{canarySettings.invincible ? '🛡️ ON' : '⭕ OFF'}</span>
                </button>

                <button
                  onClick={() => setCanarySettings(s => ({ ...s, infiniteBoost: !s.infiniteBoost }))}
                  className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${canarySettings.infiniteBoost ? 'bg-purple-600/50 border-purple-300 text-white' : 'bg-white/5 border-white/10 text-white/70'}`}
                >
                  <span className="font-bold text-sm">Infinite Multi-Jump</span>
                  <span className="text-lg">{canarySettings.infiniteBoost ? '🚀 ON' : '⭕ OFF'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* SCREEN: TROPHY ROOM */}
        {screen === 'trophy' && (
          <div className="w-full max-w-2xl bg-black/40 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl animate-fadeIn">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black flex items-center space-x-2">
                <Trophy className="text-yellow-400" />
                <span>Trophy Room & High Scores</span>
              </h2>
              <button 
                onClick={() => setScreen('menu')}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold border border-white/20"
              >
                Back
              </button>
            </div>

            <div className="space-y-4">
              {WORLDS.map(w => (
                <div key={w.id} className="bg-white/5 p-4 rounded-2xl border border-white/10 flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <span className="text-2xl">🏆</span>
                    <div>
                      <div className="font-bold text-pink-200">{w.name}</div>
                      <div className="text-xs text-white/60">{w.description}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-yellow-300 font-semibold uppercase">High Score</div>
                    <div className="text-xl font-black text-white">{highScores[w.id] || 0}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="w-full max-w-5xl flex items-center justify-between text-xs text-white/50 px-4 py-2 z-20">
        <div>Poodle Ride Adventure • Canary Experimental Build</div>
        <div>Fairies Dreams Fantasy Arcade</div>
      </footer>

    </div>
  );
}
