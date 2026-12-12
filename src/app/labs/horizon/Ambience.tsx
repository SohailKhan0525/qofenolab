"use client";
import { useEffect, useRef, useState } from "react";
import { randomStream } from "./terrain";

// Two slow, independent swells in a low-pass noise bed. No sound until requested.
function water(ctx: AudioContext) {
  const out = ctx.createGain();
  out.gain.value = 0;
  out.connect(ctx.destination);
  const rng = randomStream(64);
  const buffer = ctx.createBuffer(2, ctx.sampleRate * 6, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const samples = buffer.getChannelData(ch);
    for (let i = 0; i < samples.length; i++) samples[i] = rng() * 2 - 1;
  }
  for (const [hz, delay, period] of [
    [370, 0, 0.089],
    [1120, 2, 0.143],
  ]) {
    const breeze = ctx.createBufferSource();
    breeze.buffer = buffer;
    breeze.loop = true;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = hz;
    filter.Q.value = -4;
    const tide = ctx.createOscillator(),
      volume = ctx.createGain(),
      swell = ctx.createGain();
    tide.frequency.value = period;
    volume.gain.value = delay ? 0.065 : 0.16;
    swell.gain.value = volume.gain.value * 0.86;
    tide.connect(swell).connect(volume.gain);
    breeze.connect(filter).connect(volume).connect(out);
    tide.start();
    breeze.start(0, delay);
  }
  return out;
}

export function Ambience() {
  const engine = useRef<{ ctx: AudioContext; out: GainNode } | null>(null);
  const [sound, setSound] = useState(false);
  const [error, setError] = useState(false);
  useEffect(() => {
    const silence = () => {
      if (document.hidden) {
        setSound(false);
        void engine.current?.ctx.suspend();
      }
    };
    document.addEventListener("visibilitychange", silence);
    return () => {
      document.removeEventListener("visibilitychange", silence);
      void engine.current?.ctx.close();
      engine.current = null;
    };
  }, []);
  async function toggle() {
    try {
      if (!engine.current) {
        const ctx = new AudioContext();
        engine.current = { ctx, out: water(ctx) };
      }
      const { ctx, out } = engine.current;
      if (sound) {
        await ctx.suspend();
        out.gain.value = 0;
      } else {
        await ctx.resume();
        out.gain.setTargetAtTime(0.82, ctx.currentTime, 0.27);
      }
      setSound(!sound);
      setError(false);
    } catch {
      setError(true);
    }
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={sound}
      aria-label="Lake sound"
      className="hz-audio"
    >
      <svg
        viewBox="0 0 26 24"
        width="25"
        height="24"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        aria-hidden="true"
      >
        {[4, 10, 18, 8, 14, 5].map((h, i) => (
          <path
            key={i}
            d={"M" + (3 + 4 * i) + " " + (12 - h / 2) + "v" + h}
            style={{ animationDelay: -i * 0.17 + "s" }}
          />
        ))}
      </svg>
      {error ? "Unavailable" : sound ? "Sound on" : "Sound off"}
    </button>
  );
}
