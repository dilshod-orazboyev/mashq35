import React, { useState, useEffect } from 'react';

export default function App() {
  const [stars, setStars] = useState([]);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // 100 ta tasodifiy yulduz yaratish
    const initialStars = Array.from({ length: 100 }).map(() => ({
      id: Math.random(),
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 3,
      speed: Math.random() * 2 + 1
    }));
    setStars(initialStars);

    const handleMove = (e) => setMouse({ x: e.clientX / 50, y: e.clientY / 50 });
    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return (
    <div className="min-h-screen bg-[#020617] overflow-hidden relative flex items-center justify-center">
      <div className="z-10 text-center pointer-events-none">
        <h1 className="text-white text-5xl font-thin tracking-[1em] opacity-50 uppercase animate-pulse">
          Voyager
        </h1>
      </div>

      {stars.map((star) => (
        <div
          key={