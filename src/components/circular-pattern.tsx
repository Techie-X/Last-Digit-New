
"use client"

import React, { useEffect, useState } from 'react';

export function CircularPattern() {
  const [pattern, setPattern] = useState<{points: any[], lines: any[]}>({ points: [], lines: [] });

  useEffect(() => {
    const center = { x: 200, y: 200 };
    const finalPoints: any[] = [];

    // Inner circle (0-9)
    const innerRadius = 40;
    for (let i = 0; i < 10; i++) {
        // Rotate by -90 degrees to put 0 at the top
        const angle = (i / 10) * 2 * Math.PI - Math.PI / 2;
        finalPoints[i] = { num: i, x: center.x + innerRadius * Math.cos(angle), y: center.y + innerRadius * Math.sin(angle) };
    }

    // Outer concentric circles (10-99)
    for (let ring = 0; ring < 9; ring++) {
        const radius = 65 + ring * 15;
        const numPointsOnRing = 10;
        const startNum = 10 + ring * 10;
        for (let i = 0; i < numPointsOnRing; i++) {
            const currentNum = startNum + i;
            if (currentNum > 99) break;
            // Rotate by -90 degrees to align with inner circle
            const angle = (i / numPointsOnRing) * 2 * Math.PI - Math.PI / 2;
            const x = center.x + radius * Math.cos(angle);
            const y = center.y + radius * Math.sin(angle);
            finalPoints[currentNum] = { num: currentNum, x: x, y: y };
        }
    }

    const lines = [];
    const innerPoints = finalPoints.slice(0, 10);
    
    // Connect points based on prompt
    const connections = [
        // Blue lines for diamond pattern
        { from: 9, to: 0, color: '#0000FF' },
        { from: 0, to: 6, color: '#0000FF' },
        { from: 6, to: 3, color: '#0000FF' },
        { from: 3, to: 0, color: '#0000FF' },
        { from: 9, to: 3, color: '#0000FF' },
        
        // Red lines for 'X' pattern
        { from: 9, to: 6, color: '#FF0000' },
        { from: 3, to: 6, color: '#FF0000' },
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
      {[...Array(10)].map((_, i) => (
        <circle
          key={i}
          cx="200"
          cy="200"
          r={40 + i * 15}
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
          strokeWidth={line.color === '#FF0000' ? "2" : "1.5"}
          strokeLinecap="round"
          filter="url(#shadow)"
        />
      ))}
      
      {/* Points and Numbers */}
      {pattern.points.map((p: any) => (
        p && <text
          key={p.num}
          x={p.x}
          y={p.y}
          fontSize={p.num < 10 ? "14" : "10"}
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
