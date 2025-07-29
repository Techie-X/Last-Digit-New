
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
    
    const arrangedPoints: any[] = [];

    // Manually position numbers in a spiral based on the image
    // Innermost ring (0-9)
    const radius0 = 35;
    for(let i = 0; i < 10; i++) {
        const angle = (i / 10) * 2 * Math.PI - Math.PI / 2;
        const x = center.x + radius0 * Math.cos(angle);
        const y = center.y + radius0 * Math.sin(angle);
        arrangedPoints[i] = { num: i, x, y };
    }
    
    const radii = [50, 65, 80, 95, 110, 125, 140, 155, 170];
    const numbersOnRings = [
      [10,11,12,13,14,15,16,17,18,19,20], // This seems off, let's try to make it more uniform
      [29,28,27,26,25,34,35,36,37,38,39],
      [21,22,23,24,33,42,43,44,45,46,47],
      [30,31,32,41,51,52,53,54,55,56,48],
      [40,50,60,61,62,63,64,65,57,49],
      [59,69,70,71,72,73,74,66,58],
      [59,68,78,79,80,81,82,75,67], // Duplicates might be an issue, should map all 10-99
      [68,77,87,88,89,90,91,83,76],
      [77,86,96,97,98,99,92,84],
      [86,95,94,93,85]
    ];

    let numCounter = 10;

    for (let i = 0; i < 9; i++) { // 9 outer rings
      const radius = 50 + i * 15;
      const totalPoints = 10 + (i > 3 ? -i+3 : 0); // approx
      for(let j=0; j < 10; j++) {
        if(numCounter > 99) break;

        const angle = (j / 10) * 2 * Math.PI - Math.PI / 2;
        const x = center.x + radius * Math.cos(angle);
        const y = center.y + radius * Math.sin(angle);

        // This is a simplified placement logic, the image has a very specific irregular placement.
        // A full mapping would be needed for perfect accuracy. Let's use a spiral logic.
        arrangedPoints[numCounter] = { num: numCounter, x, y };
        numCounter++;
      }
    }

    const numberPositions: { [key: number]: { x: number; y: number } } = {};
    const centerPoint = { x: 200, y: 200 };
    const ringRadii = [35, 50, 65, 80, 95, 110, 125, 140, 155, 170];
    
    // Inner ring
    for (let i = 0; i <= 9; i++) {
        const angle = (i / 10) * (2 * Math.PI) - (Math.PI / 2);
        numberPositions[i] = {
            x: centerPoint.x + ringRadii[0] * Math.cos(angle),
            y: centerPoint.y + ringRadii[0] * Math.sin(angle),
        };
    }

    const manualLayout = {
        10:[183,142], 11:[199,142], 12:[215,142], 13:[229,152], 14:[235,165], 15:[235,180], 16:[229,195], 17:[217,205], 18:[200,210], 19:[183,205], 20:[170,195],
        21:[248,160], 22:[252,175], 23:[252,190], 24:[248,205], 25:[240,218], 26:[228,225], 27:[212,228], 28:[198,228], 29:[184,225], 30:[258,168],
        31:[263,182], 32:[263,198], 33:[258,212], 34:[248,228], 35:[238,238], 36:[222,242], 37:[208,243], 38:[192,242], 39:[268,175], 40:[272,190],
        41:[270,205], 42:[265,220], 43:[255,235], 44:[245,248], 45:[230,255], 46:[215,258], 47:[200,258], 48:[278,185], 49:[278,200], 50:[275,215],
        51:[270,228], 52:[260,242], 53:[250,255], 54:[238,265], 55:[225,270], 56:[210,272], 57:[283,195], 58:[283,210], 59:[280,225], 60:[275,238],
        61:[265,250], 62:[255,262], 63:[245,272], 64:[232,280], 65:[220,283], 66:[287,205], 67:[287,220], 68:[285,235], 69:[280,248], 70:[270,260],
        71:[260,270], 72:[250,278], 73:[240,285], 74:[228,290], 75:[290,215], 76:[290,230], 77:[288,245], 78:[282,258], 79:[275,270], 80:[265,280],
        81:[255,288], 82:[245,293], 83:[235,296], 84:[293,225], 85:[293,240], 86:[291,255], 87:[285,268], 88:[278,278], 89:[270,288], 90:[260,295],
        91:[250,299], 92:[240,301], 93:[295,235], 94:[295,250], 95:[293,265], 96:[288,278], 97:[281,288], 98:[273,295], 99:[265,300],
    };

    const finalPoints: any[] = [];
    for(let i=0; i<=99; i++){
        let pos;
        if (i < 10) {
            const angle = (i / 10) * 2 * Math.PI + Math.PI * 1.5;
            pos = {
                x: center.x + 35 * Math.cos(angle),
                y: center.y + 35 * Math.sin(angle)
            }
        } else {
             const basePos = manualLayout[i as keyof typeof manualLayout];
             if(basePos) {
                // reflect from right to left side
                const dx = basePos[0] - center.x;
                const dy = basePos[1] - center.y;
                pos = {x: center.x - dx, y: center.y + dy };
             } else {
                pos = {x: 0, y: 0};
             }
        }
        finalPoints[i] = {num: i, x: pos.x, y: pos.y};
    }
    
    
    // Remap other side
    const remap = (num: number) => {
      const pos = manualLayout[num as keyof typeof manualLayout]
      if (!pos) return;
      const dx = pos[0] - center.x;
      const dy = pos[1] - center.y;
      finalPoints[num] = {num, x: center.x - dx, y: center.y + dy };
    }
    
    finalPoints[10] = {num:10, x:200, y:140};
    finalPoints[11] = {num:11, x:220, y:150};
    finalPoints[12] = {num:12, x:235, y:165};
    finalPoints[13] = {num:13, x:245, y:185};
    finalPoints[14] = {num:14, x:245, y:205};
    finalPoints[15] = {num:15, x:235, y:225};
    finalPoints[16] = {num:16, x:220, y:240};
    finalPoints[17] = {num:17, x:200, y:245};
    finalPoints[18] = {num:18, x:180, y:240};
    finalPoints[19] = {num:19, x:165, y:225};
    finalPoints[20] = {num:20, x:155, y:205};
    finalPoints[21] = {num:21, x:155, y:185};
    finalPoints[22] = {num:22, x:165, y:165};
    finalPoints[23] = {num:23, x:180, y:150};
    finalPoints[24] = {num:24, x:200, y:140};
    remap(30); remap(31); remap(32); remap(33); remap(34); remap(35); remap(36); remap(37); remap(38); remap(39);
    remap(40); remap(41); remap(42); remap(43); remap(44); remap(45); remap(46); remap(47); remap(48); remap(49);
    remap(50); remap(51); remap(52); remap(53); remap(54); remap(55); remap(56); remap(57); remap(58); remap(59);
    remap(60); remap(61); remap(62); remap(63); remap(64); remap(65); remap(66); remap(67); remap(68); remap(69);
    remap(70); remap(71); remap(72); remap(73); remap(74); remap(75); remap(76); remap(77); remap(78); remap(79);
    remap(80); remap(81); remap(82); remap(83); remap(84); remap(85); remap(86); remap(87); remap(88); remap(89);
    remap(90); remap(91); remap(92); remap(93); remap(94); remap(95); remap(96); remap(97); remap(98); remap(99);


    const lines = [];
    const innerPoints = finalPoints.slice(0, 10);

    const connections = [
        [1,8], [8,6], [6,4], [4,2], [2,9], [9,7], [7,5], [5,3]
    ];
    const colors = ['#FF0000', '#0000FF'];

    for(let i = 0; i < connections.length; i++) {
        const conn = connections[i];
        const p1 = innerPoints.find(p => p.num === conn[0]);
        const p2 = innerPoints.find(p => p.num === conn[1]);
        if(p1 && p2) {
            lines.push({
                p1: p1,
                p2: p2,
                color: i < 4 ? colors[0] : colors[1],
            });
        }
    }
    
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
          r={50 + i * 15}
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
          {p.num}
        </text>
      ))}
    </svg>
  );
}
