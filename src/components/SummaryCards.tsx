"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  FileText, 
  ShoppingCart, 
  Users, 
  Truck,
  TrendingUp,
  TrendingDown
} from "lucide-react";

interface SummaryCardProps {
  title: string;
  value: string;
  comparison: string;
  change: string;
  isPositive: boolean;
  icon: React.ReactNode;
  isHighlighted?: boolean;
}

function SummaryCard({ 
  title, 
  value, 
  comparison, 
  change, 
  isPositive, 
  icon,
  isHighlighted = false 
}: SummaryCardProps) {
  return (
    <Card className={isHighlighted ? "bg-primary text-primary-foreground" : ""}>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className={`p-2 rounded-lg ${isHighlighted ? "bg-primary-foreground/20" : "bg-muted"}`}>
            {icon}
          </div>
          <Badge
            variant="outline"
            className={`${
              isPositive
                ? "text-green-500 bg-green-500/10 border-green-500/20"
                : "text-red-500 bg-red-500/10 border-red-500/20"
            } ${isHighlighted ? "bg-primary-foreground/20 border-primary-foreground/20" : ""}`}
          >
            {isPositive ? (
              <TrendingUp className="h-3 w-3" />
            ) : (
              <TrendingDown className="h-3 w-3" />
            )}
            <span>{change}</span>
          </Badge>
        </div>
        <div>
          <p className={`text-sm mb-1 ${isHighlighted ? "text-primary-foreground/80" : "text-muted-foreground"}`}>
            {title}
          </p>
          <p className={`text-3xl font-bold mb-1 ${isHighlighted ? "text-primary-foreground" : ""}`}>
            {value}
          </p>
          <p className={`text-xs ${isHighlighted ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
            {comparison}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}

export function SummaryCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <SummaryCard
        title="Total Sales"
        value="$612.917"
        comparison="Products vs last month"
        change="+2.08%"
        isPositive={true}
        icon={<FileText className="h-5 w-5" />}
        isHighlighted={true}
      />
      <SummaryCard
        title="Total Orders"
        value="34.760"
        comparison="Orders vs last month"
        change="+12.4%"
        isPositive={true}
        icon={<ShoppingCart className="h-5 w-5" />}
      />
      <SummaryCard
        title="Visitor"
        value="14.987"
        comparison="Users vs last month"
        change="-2.08%"
        isPositive={false}
        icon={<Users className="h-5 w-5" />}
      />
      <SummaryCard
        title="Total Sold Products"
        value="12.987"
        comparison="Products vs last month"
        change="+12.1%"
        isPositive={true}
        icon={<Truck className="h-5 w-5" />}
      />
    </div>
  );
}

// Export SummaryCard for individual use
export { SummaryCard };

