"use client";

import React, { useEffect, useState } from 'react';

const Confetti: React.FC = () => {
  const [pieces, setPieces] = useState<React.ReactNode[]>([]);

  useEffect(() => {
    const confettiColors = ['#FF9933', '#FFFFFF', '#128A0E', '#000080'];
    const newPieces = Array.from({ length: 150 }).map((_, index) => {
      const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
      const style: React.CSSProperties = {
        left: `${Math.random() * 100}%`,
        backgroundColor: color,
        animationDelay: `${Math.random() * 5}s`,
        transform: `rotate(${Math.random() * 360}deg)`
      };
      return <div key={index} className="confetti" style={style}></div>;
    });
    setPieces(newPieces);
  }, []);

  return <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-[100]">{pieces}</div>;
};

export default Confetti;
