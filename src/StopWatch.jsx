import React, { useState, useRef, useEffect } from "react";

export default function StopWatch() {
  const [currentTime, setCurrentTime] = useState(0);
  const intervalRef = useRef(null);
  const [play, setPlay] = useState(true);
  const [timelimit, setTimeLimit] = useState(null);

  const handleStart = () => {
    setPlay(false);
    if (intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      setCurrentTime((prev) => prev + 1);
    }, 1000);
  };

  useEffect(() => {
    if (timelimit === currentTime) {

      handlePause();
      setTimeLimit(null)
      
    }
  }, [currentTime]);

  const handlePause = () => {
    setPlay(true);
    clearInterval(intervalRef.current);
    intervalRef.current = null;
  };

  const formatTime = (time) => {
    const hr = Math.floor(time / 3600);
    const min = Math.floor((time % 3600) / 60);
    const sec = time % 60;
    return `${hr}:${min.toString().padStart(2, "0")}:${sec
      .toString()
      .padStart(2, "0")}`;
  };

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-[#e0e4ff] to-[#f9f9fc] flex flex-col justify-center items-center gap-10">
      <h1 className="text-xl font-bold text-gray-900 text-shadow-lg">
        Time Limit : {timelimit ? timelimit : 0}
      </h1>
      <section className="flex justify-center items-center w-100">
        <h1 className="text-6xl font-bold text-gray-900 text-shadow-lg">
          {formatTime(currentTime)}
        </h1>
      </section>

      <section className="flex justify-center items-center gap-10">
        <button
          className="px-7 py-3 text-lg font-semibold text-gray-900 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-md"
          onClick={() => setTimeLimit(5)}
        >
          5 sec
        </button>
        <button
          className="px-7 py-3 text-lg font-semibold text-gray-900 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-md"
          onClick={() => setTimeLimit(30)}
        >
          30 sec
        </button>
        <button
          className="px-7 py-3 text-lg font-semibold text-gray-900 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-md"
          onClick={() => setTimeLimit(60)}
        >
          1 Min
        </button>
      </section>

      <section className="flex justify-center items-center gap-10">
        <button
          className="px-7 py-3 text-lg font-semibold text-gray-900 rounded-2xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-md"
          onClick={play ? handleStart : handlePause}
        >
          {play ? "►" : "||"}
        </button>
      </section>
    </div>
  );
}
