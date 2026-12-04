import { useEffect, useState } from 'react';

interface CountdownProps {
  startedAt: string;
  minutes: number;
}

const MILLISECONDS_PER_MINUTE = 60_000;
const TICK_INTERVAL_MS = 1_000;

function formatRemaining(milliseconds: number): string {
  const totalSeconds = Math.max(0, Math.ceil(milliseconds / 1_000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function Countdown({ startedAt, minutes }: CountdownProps) {
  const deadline = new Date(startedAt).getTime() + minutes * MILLISECONDS_PER_MINUTE;
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const intervalId = window.setInterval(() => setNow(Date.now()), TICK_INTERVAL_MS);
    return () => window.clearInterval(intervalId);
  }, []);

  const remaining = deadline - now;

  if (remaining <= 0) {
    return (
      <p className="countdown countdown--expired" role="status">
        O prazo de confirmação terminou. Atualize a página para ver o estado mais recente.
      </p>
    );
  }

  return (
    <p className="countdown" role="timer">
      {formatRemaining(remaining)}
    </p>
  );
}
