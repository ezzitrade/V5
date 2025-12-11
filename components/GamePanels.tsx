'use client';

import React, { useState } from 'react';
import { useGameState } from '@/context/GameStateContext';

export function PuzzlePanel() {
  const { contributeWarEnergy } = useGameState();
  const [difficulty, setDifficulty] = useState<'easy' | 'hard'>('easy');
  const [message, setMessage] = useState<string | null>(null);

  const handleSolve = () => {
    const base = difficulty === 'easy' ? 50 : 120;
    contributeWarEnergy(base, 'PUZZLE_SOLVED', difficulty);
    setMessage(
      difficulty === 'easy'
        ? 'Nice warm-up. Your avatar amplified the signal and pushed the Realm forward.'
        : 'Insane — you cracked a war-tier puzzle. Massive energy injected into the conflict.'
    );
  };

  return (
    <section className="glass-panel flex flex-col gap-3 border-fuchsia-500/40 bg-slate-950/80 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold tracking-[0.25em] text-fuchsia-400">PUZZLE CORE</h2>
          <p className="mt-1 text-xs text-slate-300">
            Every solved grid uploads encrypted intel to the war. Higher difficulty = higher warEnergy.
          </p>
        </div>
        <div className="flex gap-2 text-[11px]">
          <button
            onClick={() => setDifficulty('easy')}
            className={`rounded-full px-3 py-1 ${
              difficulty === 'easy'
                ? 'bg-fuchsia-500/20 text-fuchsia-200 border border-fuchsia-400/70'
                : 'bg-slate-900/80 text-slate-300'
            }`}
          >
            Warm‑up
          </button>
          <button
            onClick={() => setDifficulty('hard')}
            className={`rounded-full px-3 py-1 ${
              difficulty === 'hard'
                ? 'bg-fuchsia-500/20 text-fuchsia-200 border border-fuchsia-400/70'
                : 'bg-slate-900/80 text-slate-300'
            }`}
          >
            War‑Tier
          </button>
        </div>
      </div>
      <div className="mt-2 grid h-32 grid-cols-4 gap-1 rounded-2xl bg-slate-900/80 p-2 text-[10px] text-slate-500">
        {Array.from({ length: 16 }).map((_, i) => (
          <div
            key={i}
            className="flex items-center justify-center rounded-xl border border-slate-700/70 bg-slate-950/80"
          >
            {i % 5 === 0 ? '◇' : i % 3 === 0 ? '◎' : i % 2 === 0 ? '△' : '□'}
          </div>
        ))}
      </div>
      <button
        onClick={handleSolve}
        className="mt-2 w-full rounded-full bg-gradient-to-r from-fuchsia-500 to-cyan-400 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-fuchsia-500/40 hover:brightness-110"
      >
        I cracked the pattern · send intel
      </button>
      {message && <p className="mt-1 text-[11px] text-fuchsia-200/90">{message}</p>}
    </section>
  );
}

export function MiningPanel() {
  const { contributeWarEnergy } = useGameState();
  const [cycles, setCycles] = useState(1);
  const [lastPulse, setLastPulse] = useState<string | null>(null);

  const triggerMining = () => {
    const base = 20 * cycles;
    contributeWarEnergy(base, 'MINING_LOOP_COMPLETED', `${cycles}x`);
    setLastPulse(`You pulsed ${cycles} mining cycles. Lava rigs echoed across Inferno Isle.`);
  };

  return (
    <section className="glass-panel flex flex-col gap-3 border-orange-500/40 bg-slate-950/80 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold tracking-[0.25em] text-orange-400">MINING LOOP</h2>
          <p className="mt-1 text-xs text-slate-300">
            Simulate Inferno rigs. More cycles = more shards = more off‑chain Ezzi energy.
          </p>
        </div>
        <div className="flex items-center gap-2 text-[11px] text-slate-300">
          Cycles
          <input
            type="range"
            min={1}
            max={5}
            value={cycles}
            onChange={e => setCycles(Number(e.target.value))}
            className="h-1 w-24 accent-orange-400"
          />
          <span className="w-5 text-right">{cycles}</span>
        </div>
      </div>
      <div className="flex h-20 items-center justify-between rounded-2xl border border-orange-500/30 bg-gradient-to-r from-orange-500/10 via-amber-400/5 to-slate-950/80 px-4 text-[11px] text-orange-100">
        <span>Inferno rigs spin up, magma cables glow, shards charge your warEnergy bank.</span>
      </div>
      <button
        onClick={triggerMining}
        className="mt-1 w-full rounded-full bg-gradient-to-r from-orange-500 to-red-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-orange-500/40 hover:brightness-110"
      >
        Run mining cycle
      </button>
      {lastPulse && <p className="mt-1 text-[11px] text-orange-100/90">{lastPulse}</p>}
    </section>
  );
}

export function BuildingPanel() {
  const { contributeWarEnergy } = useGameState();
  const [level, setLevel] = useState(1);

  const handleUpgrade = () => {
    const next = level + 1;
    setLevel(next);
    const base = 35 * next;
    contributeWarEnergy(base, 'BUILDING_UPGRADED', `L${next}`);
  };

  return (
    <section className="glass-panel flex flex-col gap-3 border-cyan-500/40 bg-slate-950/80 p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold tracking-[0.25em] text-cyan-400">REALM BUILDINGS</h2>
          <p className="mt-1 text-xs text-slate-300">
            Upgrade Neon Nexus towers and Mystic temples. Each level is a permanent signal for your Realm.
          </p>
        </div>
        <div className="text-right text-xs text-slate-300">
          <div className="text-[10px] uppercase tracking-[0.2em] text-cyan-400">Current Level</div>
          <div className="text-lg font-semibold text-cyan-300">L{level}</div>
        </div>
      </div>
      <div className="mt-1 h-20 rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-500/10 via-fuchsia-500/10 to-slate-950/80 px-4 py-3 text-[11px] text-cyan-100">
        <p>
          Buildings define your Realm&apos;s footprint. Higher levels amplify every capsule, puzzle and mining cycle you
          run.
        </p>
      </div>
      <button
        onClick={handleUpgrade}
        className="mt-1 w-full rounded-full bg-gradient-to-r from-cyan-500 to-fuchsia-500 px-4 py-2 text-xs font-semibold text-slate-950 shadow-lg shadow-cyan-500/40 hover:brightness-110"
      >
        Upgrade core district
      </button>
    </section>
  );
}
