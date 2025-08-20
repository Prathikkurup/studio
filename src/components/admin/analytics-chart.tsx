"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartTooltipContent } from "@/components/ui/chart"

const chartData = [
  { month: "Jan", verifications: 186, fraudAttempts: 80 },
  { month: "Feb", verifications: 305, fraudAttempts: 200 },
  { month: "Mar", verifications: 237, fraudAttempts: 120 },
  { month: "Apr", verifications: 73, fraudAttempts: 190 },
  { month: "May", verifications: 209, fraudAttempts: 130 },
  { month: "Jun", verifications: 214, fraudAttempts: 140 },
]

export function AnalyticsChart() {
  return (
        <CardContent className="pl-2">
            <ResponsiveContainer width="100%" height={350}>
            <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis
                dataKey="month"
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
                <Tooltip
                cursor={{ fill: 'hsl(var(--accent) / 0.1)' }}
                content={<ChartTooltipContent />}
              />
                <Bar dataKey="verifications" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} name="Verifications" />
                <Bar dataKey="fraudAttempts" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} name="Fraud Attempts" />
            </BarChart>
            </ResponsiveContainer>
        </CardContent>
  )
}
