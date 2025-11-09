"use client";

import { RadialBar, RadialBarChart, Cell } from "recharts";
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
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const chartConfig = {
  sales: {
    label: "Sales",
  },
  electronic: {
    label: "Electronic",
    color: "#3B82F6", // Vibrant blue
  },
  games: {
    label: "Games",
    color: "#EF4444", // Red
  },
  furniture: {
    label: "Furniture",
    color: "#9CA3AF", // Light gray
  },
} satisfies ChartConfig;

const chartData = [
  { category: "electronic", sales: 2487, fill: "var(--color-electronic)" },
  { category: "games", sales: 1828, fill: "var(--color-games)" },
  { category: "furniture", sales: 1463, fill: "var(--color-furniture)" },
];

type ActiveCategory = keyof typeof chartConfig | "all" | null;

export function ProductStatisticChart() {
  const [activeCategory, setActiveCategory] = React.useState<ActiveCategory>(null);
  const totalSales = 9829;

  return (
    <Card className="flex flex-col h-full">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Product Statistic</CardTitle>
            <CardDescription>Track your product sales</CardDescription>
          </div>
          <Select defaultValue="today">
            <SelectTrigger className="w-[100px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="week">This Week</SelectItem>
              <SelectItem value="month">This Month</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col pb-0">
        <div className="relative w-full">
          <ChartContainer
            config={chartConfig}
            className="w-full aspect-square"
          >
            <RadialBarChart 
              data={chartData} 
              innerRadius="30%" 
              outerRadius="70%"
              onMouseMove={(data) => {
                if (data && data.activePayload && data.activePayload[0]) {
                  setActiveCategory(data.activePayload[0].payload.category);
                }
              }}
              onMouseLeave={() => setActiveCategory(null)}
            >
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel nameKey="category" />}
              />
              <RadialBar
                cornerRadius={10}
                dataKey="sales"
                background
                className="drop-shadow-lg"
              >
                {chartData.map((entry, index) => (
                  <Cell 
                    key={`cell-${index}`} 
                    fill={entry.fill}
                    filter={activeCategory === entry.category ? `url(#radial-glow-${entry.category})` : undefined}
                    opacity={activeCategory === null || activeCategory === entry.category ? 1 : 0.3}
                  />
                ))}
              </RadialBar>
              <defs>
                {chartData.map((entry) => (
                  <filter
                    key={`filter-${entry.category}`}
                    id={`radial-glow-${entry.category}`}
                    x="-50%"
                    y="-50%"
                    width="200%"
                    height="200%"
                  >
                    <feGaussianBlur stdDeviation="8" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                ))}
              </defs>
            </RadialBarChart>
          </ChartContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <p className="text-3xl font-bold">{totalSales.toLocaleString()}</p>
            <p className="text-sm text-muted-foreground">Products Sales</p>
            <Badge
              variant="outline"
              className="text-green-500 bg-green-500/10 border-green-500/20 mt-2"
            >
              <TrendingUp className="h-3 w-3" />
              <span>+5.34%</span>
            </Badge>
          </div>
        </div>
        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#3B82F6]" />
              <span className="text-sm">Electronic</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold">2.487</span>
              <Badge
                variant="outline"
                className="text-green-500 bg-green-500/10 border-green-500/20 text-xs"
              >
                <TrendingUp className="h-3 w-3" />
                <span>+1.8%</span>
              </Badge>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#EF4444]" />
              <span className="text-sm">Games</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold">1.828</span>
              <Badge
                variant="outline"
                className="text-green-500 bg-green-500/10 border-green-500/20 text-xs"
              >
                <TrendingUp className="h-3 w-3" />
                <span>+2.3%</span>
              </Badge>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#9CA3AF]" />
              <span className="text-sm">Furniture</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold">1.463</span>
              <Badge
                variant="outline"
                className="text-red-500 bg-red-500/10 border-red-500/20 text-xs"
              >
                <TrendingDown className="h-3 w-3" />
                <span>-1.04%</span>
              </Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
