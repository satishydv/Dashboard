"use client";

import { Bar, BarChart, XAxis, YAxis, Cell } from "recharts";
import React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const chartData = [
  { month: "Jan", seen: 12000, sales: 10000 },
  { month: "Feb", seen: 15000, sales: 13000 },
  { month: "Mar", seen: 18000, sales: 16000 },
  { month: "Apr", seen: 43787, sales: 39784 },
  { month: "May", seen: 50000, sales: 45000 },
  { month: "Jun", seen: 55000, sales: 50000 },
  { month: "Jul", seen: 60000, sales: 55000 },
];

const chartConfig = {
  seen: {
    label: "Seen product",
    color: "#9CA3AF", // Light gray
  },
  sales: {
    label: "Sales",
    color: "#3B82F6", // Vibrant blue
  },
} satisfies ChartConfig;

export function CustomerHabitsChart() {
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Customer Habbits</CardTitle>
            <CardDescription>Track your customer habbits</CardDescription>
          </div>
          <Select defaultValue="year">
            <SelectTrigger className="w-[120px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="year">This year</SelectItem>
              <SelectItem value="month">This month</SelectItem>
              <SelectItem value="week">This week</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-muted-foreground" />
            <span className="text-sm text-muted-foreground">Seen product</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-[#3B82F6]" />
            <span className="text-sm text-muted-foreground">Sales</span>
          </div>
        </div>
        <ChartContainer config={chartConfig}>
          <BarChart
            accessibilityLayer
            data={chartData}
            onMouseLeave={() => setActiveIndex(null)}
          >
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => {
                if (value >= 1000) return `${value / 1000}K`;
                return value.toString();
              }}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent indicator="line" />}
            />
            <Bar dataKey="seen" fill="var(--color-seen)" radius={4}>
              {chartData.map((_, index) => (
                <Cell
                  key={`cell-seen-${index}`}
                  fillOpacity={
                    activeIndex === null ? 1 : activeIndex === index ? 1 : 0.3
                  }
                  stroke={activeIndex === index ? "var(--color-seen)" : ""}
                  onMouseEnter={() => setActiveIndex(index)}
                  className="duration-200"
                />
              ))}
            </Bar>
            <Bar dataKey="sales" fill="var(--color-sales)" radius={4}>
              {chartData.map((_, index) => (
                <Cell
                  key={`cell-sales-${index}`}
                  fillOpacity={
                    activeIndex === null ? 1 : activeIndex === index ? 1 : 0.3
                  }
                  stroke={activeIndex === index ? "var(--color-sales)" : ""}
                  onMouseEnter={() => setActiveIndex(index)}
                  className="duration-200"
                />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}

