"use client";

import { useEffect, useRef } from "react";

const AUDIO_SRC = "/audio/sajan-intro.mp3";

export function LoadingAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.65;
    let active = true;

    const unlock = () => {
      if (!active || !audio.paused) return;
      void audio.play().catch(() => {});
    };

    void audio.play().catch(() => {
      if (!active) return;
      window.addEventListener("pointerdown", unlock, { once: true });
      window.addEventListener("keydown", unlock, { once: true });
    });

    return () => {
      active = false;
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      audio.pause();
    };
  }, []);

  return <audio ref={audioRef} src={AUDIO_SRC} preload="auto" autoPlay />;
}
