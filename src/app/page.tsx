import { SummaryCard } from "@/components/SummaryCards";
import { ProductStatisticChart } from "@/components/GlowingRadial";
import { CustomerHabitsChart } from "@/components/MultipleBar";
import CustomerBubbleChart from "@/components/BubbleChart";
import { FileText, ShoppingCart, Users, Truck } from "lucide-react";

const Homepage = () => {
  return (
    <div className="space-y-4 py-4">
      {/* First Two Rows: 2 Summary Cards + Radial Chart on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column - Summary Cards */}
        <div className="lg:col-span-2 space-y-4">
          {/* First Row - 2 Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
          </div>
          
          {/* Second Row - 2 Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
        </div>
        
        {/* Right Column - Radial Chart spanning both rows */}
        <div className="lg:col-span-1 flex">
          <ProductStatisticChart />
        </div>
      </div>
      
      {/* Third Row - Bar Chart and Bubble Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Customer Habits Chart - Left */}
        <CustomerHabitsChart />
        
        {/* Customer Growth Chart - Right */}
        <CustomerBubbleChart />
      </div>
    </div>
  );
};

export default Homepage;
