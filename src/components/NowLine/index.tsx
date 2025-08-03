import { useEffect, useState } from "react";

export default function NowLine({
  intervalMinutes,
}: {
  intervalMinutes: number;
}) {
  const [currentTime, setCurrentTime] = useState(new Date());

  function getTopOffset(now: Date): number {
    const totalMinutes = now.getHours() * 60 + now.getMinutes();
    return (totalMinutes / 60) * (intervalMinutes == 60 ? 64 : intervalMinutes == 30 ? 120 : 240); // 64px per jam
  }

  const [top, setTop] = useState(getTopOffset(currentTime));

  useEffect(() => {
    // Update every second for smooth time display
    const interval = setInterval(() => {
      const now = new Date();
      setCurrentTime(now);
      setTop(getTopOffset(now));
    }, 1000);

    return () => clearInterval(interval);
  }, [intervalMinutes]);

  const isToday = true;

  if (!isToday) return null;

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-GB", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <div
      className="absolute -left-[60px] z-50 pointer-events-none"
      style={{ top, width: "calc(100% + 60px)" }}
    >
      <div className="border-t-2 border-red-500 w-full relative">
        <div className="absolute -top-[10.8px] left-2 bg-red-200 text-black border-2 border-red-500 rounded-full text-xs px-1 font-[600]">
          {formatTime(currentTime)}
        </div>
      </div>
    </div>
  );
}
