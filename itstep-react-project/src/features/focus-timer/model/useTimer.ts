import { useEffect, useRef, useState } from "react";

export function useTimer() {
  const [seconds, setSeconds] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearTimer = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const start = () => {
    if (isActive) return;
    setIsActive(true);
    intervalRef.current = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);
  };

  const stop = () => {
    setIsActive(false);
    clearTimer();
  };

  const reset = () => {
    setIsActive(false);
    clearTimer();
    setSeconds(0);
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  return { seconds, isActive, start, stop, reset };
}
