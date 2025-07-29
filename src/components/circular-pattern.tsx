
"use client"

import React, { useEffect, useState } from 'react';

// A simple pseudo-random number generator to ensure the pattern is the same for a given day
const LCG = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 2**32;
  return seed / 2**32;
};

export function CircularPattern() {
  const [pattern, setPattern] = useState({ points: [], lines: [] });

  useEffect(() => {
    const today = new Date();
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    const random = LCG(seed);

    const center = { x: 200, y: 200 };
    const rings = 5;
    const pointsPerRing = [10, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9];
    let currentNumber = 0;

    const points: any[] = [];
    
    // Generate points for numbers 0-99
    for (let i = 0; i < rings; i++) {
        const radius = 35 + i * 30;
        const totalPoints = i === 0 ? 10 : 20;
        for (let j = 0; j < totalPoints; j++) {
            if (currentNumber > 99) break;
            const angle = (j / totalPoints) * 2 * Math.PI - Math.PI / 2;
            const x = center.x + radius * Math.cos(angle);
            const y = center.y + radius * Math.sin(angle);
            points.push({ num: currentNumber, x, y, radius });
            currentNumber++;
        }
    }

    const arrangedPoints: any[] = [];
    const spiralOrder = [
        0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
        10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
        29, 28, 27, 26, 25, 24, 23, 22, 21, 20,
        30, 31, 32, 33, 34, 35, 36, 37, 38, 39,
        49, 48, 47, 46, 45, 44, 43, 42, 41, 40,
        50, 51, 52, 53, 54, 55, 56, 57, 58, 59,
        69, 68, 67, 66, 65, 64, 63, 62, 61, 60,
        70, 71, 72, 73, 74, 75, 76, 77, 78, 79,
        89, 88, 87, 86, 85, 84, 83, 82, 81, 80,
        90, 91, 92, 93, 94, 95, 96, 97, 98, 99
    ];
    
    // Manually position numbers in a spiral
    const baseRadius = 35;
    const radiusIncrement = 15;
    const numOnRing = [10, 10, 10, 10, 10, 10, 10, 10, 10, 10]; // 10 numbers per ring for 100 numbers

    let numCounter = 0;
    for (let i = 0; i < 10; i++) {
        const radius = baseRadius + i * radiusIncrement;
        const angleStep = 2 * Math.PI / numOnRing[i];
        for(let j=0; j < numOnRing[i]; j++) {
            if(numCounter > 99) break;
            const angle = j * angleStep - Math.PI / 2;
            const x = center.x + radius * Math.cos(angle);
            const y = center.y + radius * Math.sin(angle);
            arrangedPoints[spiralOrder[numCounter]] = { num: spiralOrder[numCounter], x, y };
            numCounter++;
        }
    }


    const lines = [];
    const numLines = 4 + Math.floor(random() * 4); // 4 to 7 lines
    const innerPoints = arrangedPoints.slice(0, 10);

    for (let i = 0; i < numLines; i++) {
        const p1Index = Math.floor(random() * innerPoints.length);
        const p2Index = Math.floor(random() * innerPoints.length);
        if (p1Index !== p2Index) {
            lines.push({
                p1: innerPoints[p1Index],
                p2: innerPoints[p2Index],
                color: random() > 0.5 ? '#FF0000' : '#0000FF',
            });
        }
    }
    
    setPattern({ points: arrangedPoints, lines: lines as any });

  }, []);

  return (
    <svg viewBox="0 0 400 400" className="w-full h-auto">
      <defs>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceAlpha" stdDeviation="1" />
          <feOffset dx="1" dy="1" result="offsetblur" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.3" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Concentric circles */}
      {[...Array(10)].map((_, i) => (
        <circle
          key={i}
          cx="200"
          cy="200"
          r={35 + i * 15}
          fill="none"
          stroke="#e0e0e0"
          strokeWidth="1"
        />
      ))}

      {/* Lines */}
      {pattern.lines.map((line: any, index) => (
        <line
          key={index}
          x1={line.p1.x}
          y1={line.p1.y}
          x2={line.p2.x}
          y2={line.p2.y}
          stroke={line.color}
          strokeWidth="2"
          filter="url(#shadow)"
        />
      ))}
      
      {/* Innermost circle border */}
       <circle
          cx="200"
          cy="200"
          r={35}
          fill="none"
          stroke="#888"
          strokeWidth="1.5"
        />

      {/* Points and Numbers */}
      {pattern.points.map((p: any) => (
        <text
          key={p.num}
          x={p.x}
          y={p.y}
          fontSize={p.num < 10 ? "12" : "10"}
          fontWeight={p.num < 10 ? "bold" : "normal"}
          fill={p.num < 10 ? "#000" : "#333"}
          textAnchor="middle"
          dominantBaseline="middle"
        >
          {p.num}
        </text>
      ))}
    </svg>
  );
}
