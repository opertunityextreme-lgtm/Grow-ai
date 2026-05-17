import React, { useState, useEffect } from 'react';

export default function RuntimeClock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 10);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date: Date) => {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    const seconds = date.getSeconds().toString().padStart(2, '0');
    const ms = Math.floor(date.getMilliseconds() / 10).toString().padStart(2, '0');
    return `${hours}:${minutes}:${seconds}:${ms}`;
  };

  return (
    <div className="flex flex-col items-end">
      <span className="text-[10px] font-mono text-[#8E9299] uppercase tracking-[0.2em] mb-1">Awareness Persistence</span>
      <div className="text-2xl font-mono font-bold tracking-tighter text-white tabular-nums">
        {formatTime(time)}
      </div>
    </div>
  );
}
