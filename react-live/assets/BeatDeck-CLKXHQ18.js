var e=`'use client';

import { useEffect, useRef, useState } from 'react';
import './BeatDeck.css';

export interface BeatDeckProps {
  /** Name in the top left corner. */
  brand?: string;
  /** Small text in the top right corner. */
  tagline?: string;
  /** The large headline. A line break in it is kept. */
  heading?: string;
  /** The text below the headline. */
  text?: string;
  /** Name printed on the machine. */
  model?: string;
  /** Tempo at the start, 70 to 160. */
  initialBpm?: number;
  /** Called with the four rows, as bits, after each change. */
  onPatternChange?: (rows: number[]) => void;
}

const presets = [
  [0x11, 0x44, 0xaa, 0x90],
  [0x49, 0x24, 0xdd, 0x82],
  [0x95, 0x40, 0xff, 0x28],
];
const tracks = ["Kick", "Clap", "Hat", "Tom"];

function hit(ctx: AudioContext, track: number, time: number) {
  const gain = ctx.createGain();
  const length = [0.3, 0.16, 0.06, 0.23][track]!;
  gain.gain.setValueAtTime([0.42, 0.18, 0.09, 0.26][track]!, time);
  gain.gain.exponentialRampToValueAtTime(0.0001, time + length);
  gain.connect(ctx.destination);
  if (track === 0 || track === 3) {
    const tone = ctx.createOscillator();
    tone.frequency.setValueAtTime(track ? 310 : 165, time);
    tone.frequency.exponentialRampToValueAtTime(track ? 122 : 48, time + 0.09);
    tone.connect(gain);
    tone.start(time);
    tone.stop(time + length);
  } else {
    const noise = ctx.createBufferSource();
    const buffer = ctx.createBuffer(
      1,
      Math.floor(length * ctx.sampleRate),
      ctx.sampleRate,
    );
    const samples = buffer.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    noise.buffer = buffer;
    const filter = ctx.createBiquadFilter();
    filter.type = track === 1 ? "bandpass" : "highpass";
    filter.frequency.value = track === 1 ? 1450 : 6500;
    noise.connect(filter).connect(gain);
    noise.start(time);
  }
}

export function BeatDeck({
  brand = "Loopworks",
  tagline = 'Rhythm composer',
  heading = 'Make\\na beat.',
  text = 'Tap the pads to write a loop.\\nStart with a groove or build your own.',
  model = 'LW–08',
  initialBpm = 108,
  onPatternChange,
}: BeatDeckProps) {
  const [rows, setRows] = useState(presets[0]!);
  const [bpm, setBpm] = useState(Math.min(160, Math.max(70, initialBpm)));
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const settings = useRef({ rows, bpm });
  useEffect(() => {
    settings.current = { rows, bpm };
  }, [rows, bpm]);
  const audio = useRef<AudioContext | null>(null);
  useEffect(() => {
    const stop = () => {
      if (document.hidden) setPlaying(false);
    };
    document.addEventListener("visibilitychange", stop);
    return () => {
      document.removeEventListener("visibilitychange", stop);
      void audio.current?.close();
      audio.current = null;
    };
  }, []);
  useEffect(() => {
    const ctx = audio.current;
    if (!ctx || !playing) {
      setStep(-1);
      void ctx?.suspend();
      return;
    }
    let next = ctx.currentTime,
      cursor = 0;
    const tick = () => {
      const { rows, bpm } = settings.current;
      if (next < ctx.currentTime) next = ctx.currentTime;
      if (next > ctx.currentTime + 0.035) return;
      rows.forEach((mask, i) => {
        if (mask & (1 << cursor)) hit(ctx, i, next);
      });
      setStep(cursor);
      cursor = (cursor + 1) % 8;
      next += 30 / bpm;
    };
    tick();
    const timer = window.setInterval(tick, 20);
    return () => window.clearInterval(timer);
  }, [playing]);
  async function toggle() {
    if (playing) {
      setPlaying(false);
      return;
    }
    try {
      audio.current ??= new AudioContext();
      await audio.current.resume();
      if (!document.hidden) setPlaying(true);
    } catch {
      setError(true);
    }
  }
  function change(pattern: number[]) {
    setRows(pattern);
    onPatternChange?.([...pattern]);
  }
  return (
    <section className="fk-beat">
      <header>
        <b>◒ {brand}</b>
        <span>{tagline}</span>
      </header>
      <div className="beat-content">
        <div>
          <h1 style={{ whiteSpace: 'pre-line' }}>{heading}</h1>
          <p style={{ whiteSpace: 'pre-line' }}>{text}</p>
          <button className="beat-play" onClick={toggle}>
            {playing ? "■　Stop" : "▶　Play loop"}
          </button>
          {error && <p role="alert">Audio unavailable in this browser.</p>}
        </div>
        <div className="beat-unit">
          <div className="beat-top">
            <b>{model}</b>
            <output>{bpm} BPM</output>
          </div>
          <div className="beat-grid">
            <span />
            {Array.from({ length: 8 }, (_, i) => (
              <i key={i} data-lit={i === step} />
            ))}
            {tracks.map((name, r) => (
              <div key={name}>
                <span>{name}</span>
                {Array.from({ length: 8 }, (_, i) => (
                  <button
                    key={i}
                    aria-label={name + " step " + (i + 1)}
                    aria-pressed={!!(rows[r]! & (1 << i))}
                    onClick={() =>
                      change(
                        rows.map((mask, j) =>
                          j === r ? mask ^ (1 << i) : mask,
                        ),
                      )
                    }
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="beat-bottom">
            <label>
              Tempo{" "}
              <input
                type="range"
                min="70"
                max="160"
                value={bpm}
                onChange={(e) => setBpm(+e.target.value)}
              />
            </label>
            <div>
              {["Dub", "Breaks", "Disco"].map((n, i) => (
                <button key={n} onClick={() => change(presets[i]!)}>
                  {n}
                </button>
              ))}
              <button onClick={() => change([0, 0, 0, 0])}>Clear</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
`;export{e as default};