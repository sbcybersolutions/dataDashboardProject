import { useState } from "react";
import { DollarSign, TrendingUp, Users, ShoppingCart } from "lucide-react";
import Header from "./components/Header";
import MetricCard from "./components/MetricCard";
import LineChartCard from "./components/charts/LineChartCard";
import BarChartCard from "./components/charts/BarChartCard";
import PieChartCard from "./components/charts/PieChartCard";
import AreaChartCard from "./components/charts/AreaChartCard";
import {
  generateMonthlyData,
  generateCategoryData,
  generateDailyData,
} from "./data/mockData";
import { useRealtimeData } from "./hooks/useRealtimeData";

function App() {
  const monthlyData = useRealtimeData(generateMonthlyData());
  const [categoryData] = useState(generateCategoryData());
  const [dailyData] = useState(generateDailyData());

  const totalRevenue = monthlyData.reduce((sum, item) => sum + item.revenue, 0);
  const avgRevenue = Math.floor(totalRevenue / monthlyData.length);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Revenue"
            value={`$${(totalRevenue / 1000).toFixed(1)}K`}
            change={12.5}
            icon={DollarSign}
          />
          <MetricCard
            title="Average Revenue"
            value={`$${(avgRevenue / 1000).toFixed(1)}K`}
            change={8.2}
            icon={TrendingUp}
          />
          <MetricCard
            title="Total Users"
            value="24.5K"
            change={-3.1}
            icon={Users}
          />
          <MetricCard
            title="Conversions"
            value="3,842"
            change={15.3}
            icon={ShoppingCart}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <LineChartCard data={monthlyData} title="Revenue vs Expenses" />
          <BarChartCard data={monthlyData} title="Monthly Comparison" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PieChartCard data={categoryData} title="Product Distribution" />
          <AreaChartCard data={dailyData} title="Daily Users & Sessions" />
        </div>
      </main>
    </div>
  );
}

export default App;
