"use client"

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from "recharts"
import { Card } from "@/components/ui/card"

const chartData = [
  { number: "0", frequency: Math.floor(Math.random() * 20) + 5 },
  { number: "1", frequency: Math.floor(Math.random() * 20) + 5 },
  { number: "2", frequency: Math.floor(Math.random() * 20) + 5 },
  { number: "3", frequency: Math.floor(Math.random() * 20) + 5 },
  { number: "4", frequency: Math.floor(Math.random() * 20) + 5 },
  { number: "5", frequency: Math.floor(Math.random() * 20) + 5 },
  { number: "6", frequency: Math.floor(Math.random() * 20) + 5 },
  { number: "7", frequency: Math.floor(Math.random() * 20) + 5 },
  { number: "8", frequency: Math.floor(Math.random() * 20) + 5 },
  { number: "9", frequency: Math.floor(Math.random() * 20) + 5 },
]

export function PatternAnalysis() {
  return (
    <div className="h-[250px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.5} />
          <XAxis 
            dataKey="number" 
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
          />
          <YAxis 
            stroke="#888888"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value}`}
          />
          <Bar 
            dataKey="frequency" 
            fill="hsl(var(--primary))" 
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
