
"use client"

import React, { useEffect, useState } from 'react';

// A simple pseudo-random number generator to ensure the pattern is the same for a given day
const LCG = (seed: number) => () => {
  seed = (seed * 1664525 + 1013904223) % 2**32;
  return seed / 2**32;
};

export function CircularPattern() {
  const [pattern, setPattern] = useState<{points: any[], lines: any[]}>({ points: [], lines: [] });

  useEffect(() => {
    const today = new Date();
    const seed = today.getFullYear() * 10000 + (today.getMonth() + 1) * 100 + today.getDate();
    const random = LCG(seed);

    const center = { x: 200, y: 200 };
    
    const finalPoints: any[] = [];
    
    // Manually position numbers 0-9 in the center
    const innerRadius = 35;
    finalPoints[0] = {num: 0, x: center.x, y: center.y};
    for(let i = 1; i <= 9; i++) {
        const angle = (i / 10 + 0.05) * 2 * Math.PI - Math.PI / 2;
        finalPoints[i] = {num: i, x: center.x + innerRadius * Math.cos(angle), y: center.y + innerRadius * Math.sin(angle) };
    }
    
    // Position numbers 10-99
    let currentNum = 10;
    for(let ring = 0; ring < 10; ring++) {
        const radius = 55 + ring * 15;
        const numPointsOnRing = 10;
        for(let i = 0; i < numPointsOnRing; i++) {
            if (currentNum > 99) break;
            const angle = (i / numPointsOnRing) * 2 * Math.PI - Math.PI / 2;
            const x = center.x + radius * Math.cos(angle);
            const y = center.y + radius * Math.sin(angle);
            
            // This is just a placeholder for the actual layout which is irregular
            // finalPoints[currentNum] = { num: currentNum, x: x, y: y };
            currentNum++;
        }
    }

    const manualLayout = {
      10: [200, 145], 11: [225, 155], 12: [240, 175], 13: [240, 200], 14: [240, 225], 15: [225, 245],
      16: [200, 255], 17: [175, 245], 18: [160, 225], 19: [160, 200], 20: [160, 175], 21: [175, 155],
      22: [225, 135], 23: [245, 145], 24: [260, 165], 25: [260, 185], 26: [260, 215], 27: [260, 235],
      28: [245, 255], 29: [225, 265], 30: [200, 270], 31: [175, 265], 32: [155, 255], 33: [140, 235],
      34: [140, 215], 35: [140, 185], 36: [140, 165], 37: [155, 145], 38: [175, 135], 39: [200, 130],
      40: [245, 125], 41: [265, 135], 42: [280, 155], 43: [280, 175], 44: [280, 200], 45: [280, 225],
      46: [280, 245], 47: [265, 265], 48: [245, 275], 49: [220, 280], 50: [200, 285], 51: [180, 280],
      52: [155, 275], 53: [135, 265], 54: [120, 245], 55: [120, 225], 56: [120, 200], 57: [120, 175],
      58: [120, 155], 59: [135, 135], 60: [155, 125], 61: [180, 120], 62: [225, 115], 63: [250, 115],
      64: [270, 120], 65: [290, 135], 66: [300, 155], 67: [300, 175], 68: [300, 200], 69: [300, 225],
      70: [300, 245], 71: [290, 265], 72: [270, 280], 73: [250, 290], 74: [225, 295], 75: [200, 300],
      76: [175, 295], 77: [150, 290], 78: [130, 280], 79: [110, 265], 80: [100, 245], 81: [100, 225],
      82: [100, 200], 83: [100, 175], 84: [100, 155], 85: [110, 135], 86: [130, 120], 87: [150, 110],
      88: [175, 105], 89: [200, 100], 90: [225, 105], 91: [250, 100], 92: [275, 105], 93: [295, 120],
      94: [310, 135], 95: [320, 155], 96: [325, 180], 97: [325, 200], 98: [325, 220], 99: [320, 245],
    };
    
    // Correctly flip coordinates for the left side of the pattern
    const mirroredLayout: { [key: number]: number[] } = {};
    Object.keys(manualLayout).forEach(keyStr => {
      const key = parseInt(keyStr);
      const pos = manualLayout[key as keyof typeof manualLayout];
      if (pos[0] >= center.x) {
         mirroredLayout[key] = pos;
      } else {
         const dx = center.x - pos[0];
         mirroredLayout[key] = [center.x + dx, pos[1]];
      }
    });

    for(let i=10; i<=99; i++){
      const pos = mirroredLayout[i];
      if(pos) {
        finalPoints[i] = {num: i, x: pos[0], y: pos[1]};
      }
    }

    const lines = [];
    const innerPoints = finalPoints.slice(0, 10);
    const connections = [
        // Blue lines
        { from: 1, to: 4, color: '#0000FF' },
        { from: 4, to: 6, color: '#0000FF' },
        { from: 6, to: 9, color: '#0000FF' },
        { from: 9, to: 2, color: '#0000FF' },
        { from: 2, to: 5, color: '#0000FF' },
        { from: 5, to: 8, color: '#0000FF' },
        { from: 8, to: 3, color: '#0000FF' },
        { from: 3, to: 7, color: '#0000FF' },
        { from: 7, to: 1, color: '#0000FF' },
        
        // Red lines
        { from: 1, to: 2, color: '#FF0000' },
        { from: 3, to: 4, color: '#FF0000' },
        { from: 5, to: 6, color: '#FF0000' },
        { from: 7, to: 8, color: '#FF0000' },
        { from: 9, to: 0, color: '#FF0000' }, // This should be 9 to center(0)
    ];

    connections.forEach(({ from, to, color }) => {
        const p1 = innerPoints.find(p => p.num === from);
        const p2 = innerPoints.find(p => p.num === to);
        if (p1 && p2) {
            lines.push({ p1, p2, color });
        }
    });
    
    setPattern({ points: finalPoints, lines: lines as any });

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
      {[...Array(11)].map((_, i) => (
        <circle
          key={i}
          cx="200"
          cy="200"
          r={45 + i * 15}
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
          strokeWidth="1.5"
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
        p && <text
          key={p.num}
          x={p.x}
          y={p.y}
          fontSize={p.num < 10 ? "12" : "10"}
          fontWeight={p.num < 10 ? "bold" : "normal"}
          fill={p.num < 10 ? "#000" : "#333"}
          textAnchor="middle"
          dominantBaseline="middle"
        >
          {p.num.toString().padStart(2, '0')}
        </text>
      ))}
    </svg>
  );
}
