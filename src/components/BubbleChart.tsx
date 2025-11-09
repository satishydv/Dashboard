"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const data = [
  { country: "United States", customers: 2417, size: 140 },
  { country: "Germany", customers: 2281, size: 130 },
  { country: "Australia", customers: 812, size: 90 },
  { country: "France", customers: 287, size: 60 },
];

const countryFlags: Record<string, string> = {
  "United States": "🇺🇸",
  "Germany": "🇩🇪",
  "Australia": "🇦🇺",
  "France": "🇫🇷",
};

// Gradient colors from dark to light blue/purple
const bubbleColors = [
  "linear-gradient(135deg, #4F46E5 0%, #6366F1 100%)", // Dark blue/purple - largest
  "linear-gradient(135deg, #6366F1 0%, #818CF8 100%)", // Medium-dark blue
  "linear-gradient(135deg, #818CF8 0%, #A5B4FC 100%)", // Medium-light blue
  "linear-gradient(135deg, #A5B4FC 0%, #C7D2FE 100%)", // Light blue - smallest
];

export default function CustomerBubbleChart() {
  const maxCustomers = Math.max(...data.map(d => d.customers));

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Customer Growth</CardTitle>
            <CardDescription>Track customer by locations</CardDescription>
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
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Section - Colorful Bubble Chart */}
          <div className="h-[250px] relative flex items-center justify-center">
            <div className="relative w-full h-full">
              {data.map((item, index) => {
                // Position bubbles in overlapping, organic pattern
                const positions = [
                  { left: "20%", top: "10%", zIndex: 1 }, // United States - largest, back
                  { left: "35%", top: "25%", zIndex: 2 }, // Germany
                  { left: "50%", top: "45%", zIndex: 3 }, // Australia
                  { left: "60%", top: "60%", zIndex: 4 }, // France - smallest, front
                ];
                const pos = positions[index];
                return (
                  <div
                    key={item.country}
                    className="absolute rounded-full flex items-center justify-center text-white font-bold shadow-lg"
                    style={{
                      width: `${item.size}px`,
                      height: `${item.size}px`,
                      left: pos.left,
                      top: pos.top,
                      zIndex: pos.zIndex,
                      background: bubbleColors[index],
                      transform: `translate(-50%, -50%)`,
                    }}
                  >
                    <span className="text-lg">{item.customers.toLocaleString()}</span>
                  </div>
                );
              })}
            </div>
          </div>
          
          {/* Right Section - Country List with Progress Bars */}
          <div className="space-y-4">
            {data.map((item) => {
              const percentage = (item.customers / maxCustomers) * 100;
              return (
                <div key={item.country} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{countryFlags[item.country]}</span>
                    <span className="text-sm font-medium">{item.country}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2.5">
                    <div
                      className="bg-[#3B82F6] h-2.5 rounded-full transition-all duration-500"
                      style={{ width: `${percentage}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
