import { memo, useRef, useState } from "react";

import { formatTime } from "../lib/formatTime";
import { useTimer } from "../model/useTimer";

export const FocusTimer = memo(function FocusTimer() {
  const { seconds, isActive, start, stop, reset } = useTimer();
  const [note, setNote] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleStop = () => {
    stop();
    inputRef.current?.focus();
  };

  const handleReset = () => {
    reset();
    setNote("");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <h3 className="font-bold text-lg text-gray-800 mb-4">
        Таймер фокусування
      </h3>

      <div className="text-center mb-6">
        <span className="text-4xl font-mono font-bold text-blue-600">
          {formatTime(seconds)}
        </span>
      </div>

      <div className="flex gap-2 mb-4">
        {isActive ? (
          <button
            type="button"
            onClick={handleStop}
            className="flex-1 bg-red-100 text-red-700 hover:bg-red-200 font-bold py-2 px-4 rounded-lg transition-colors"
          >
            Stop
          </button>
        ) : (
          <button
            type="button"
            onClick={start}
            className="flex-1 bg-green-100 text-green-700 hover:bg-green-200 font-bold py-2 px-4 rounded-lg transition-colors"
          >
            Start
          </button>
        )}

        <button
          type="button"
          onClick={handleReset}
          disabled={seconds === 0 && !isActive && !note}
          className="bg-gray-100 text-gray-700 hover:bg-gray-200 disabled:opacity-50 font-bold py-2 px-4 rounded-lg transition-colors"
        >
          Reset
        </button>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="focus-note"
          className="text-sm font-medium text-gray-700"
        >
          Що ви встигли вивчити?
        </label>
        <input
          id="focus-note"
          type="text"
          ref={inputRef}
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Напишіть коротку нотатку..."
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );
});
