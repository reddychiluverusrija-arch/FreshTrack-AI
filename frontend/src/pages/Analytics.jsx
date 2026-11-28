
import { useState } from "react";

import {
  BarChart3,
  Package,
  Leaf,
  AlertTriangle,
  TrendingUp,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// Sample product category data
const categoryData = [
  { category: "Dairy", products: 45 },
  { category: "Fruits", products: 35 },
  { category: "Vegetables", products: 60 },
  { category: "Bakery", products: 25 },
];

// Sample freshness data
const freshnessData = [
  { status: "Fresh", count: 65 },
  { status: "Good", count: 25 },
  { status: "Warning", count: 7 },
  { status: "Critical", count: 3 },
];

const chartColors = [
  "#16a34a",
  "#3b82f6",
  "#eab308",
  "#ef4444",
];

// Sample monthly waste data
const wasteData = [
  { month: "Jan", waste: 12 },
  { month: "Feb", waste: 10 },
  { month: "Mar", waste: 8 },
  { month: "Apr", waste: 9 },
  { month: "May", waste: 6 },
  { month: "Jun", waste: 5 },
];

// Analytics summary card
function AnalyticsCard({ title, value, description, icon: Icon, color }) {
  return (
    <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{title}</p>

        <div className={`rounded-lg p-3 ${color}`}>
          <Icon size={22} />
        </div>
      </div>

      <h2 className="mt-4 text-2xl font-bold text-gray-800">
        {value}
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        {description}
      </p>

    </div>
  );
}

function Analytics() {
  const [period, setPeriod] = useState("6 Months");

  // Calculate total products
  const totalProducts = categoryData.reduce(
    (total, item) => total + item.products,
    0
  );

  // Calculate freshness percentage
  const freshProducts = freshnessData.find(
    (item) => item.status === "Fresh"
  ).count;

  const freshnessPercentage = Math.round(
    (freshProducts / freshnessData.reduce(
      (total, item) => total + item.count,
      0
    )) * 100
  );

  // Calculate total estimated waste
  const totalWaste = wasteData.reduce(
    (total, item) => total + item.waste,
    0
  );

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Food Analytics
        </h1>

        <p className="mt-1 text-gray-500">
          Analyze product freshness, categories and estimated food waste.
        </p>
      </div>

      {/* Period selection */}
      <div className="flex justify-end">
        <select
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
          className="rounded-lg border bg-white px-4 py-2 outline-none"
        >
          <option>6 Months</option>
          <option>Last Month</option>
          <option>Last 7 Days</option>
        </select>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <AnalyticsCard
          title="Total Products"
          value={totalProducts}
          description="Products in sample inventory"
          icon={Package}
          color="bg-blue-100 text-blue-600"
        />

        <AnalyticsCard
          title="Fresh Products"
          value={`${freshnessPercentage}%`}
          description="Share classified as Fresh"
          icon={Leaf}
          color="bg-green-100 text-green-600"
        />

        <AnalyticsCard
          title="Critical Products"
          value="3%"
          description="Require attention"
          icon={AlertTriangle}
          color="bg-red-100 text-red-600"
        />

        <AnalyticsCard
          title="Estimated Food Waste"
          value={`${totalWaste} kg`}
          description="Sample data across six months"
          icon={TrendingUp}
          color="bg-yellow-100 text-yellow-600"
        />

      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Category chart */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">

          <h2 className="text-lg font-semibold text-gray-800">
            Product Category Analysis
          </h2>

          <p className="mb-5 text-sm text-gray-500">
            Number of products in each category
          </p>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>

                <CartesianGrid strokeDasharray="3 3" />

                <XAxis dataKey="category" />

                <YAxis />

                <Tooltip />

                <Bar
                  dataKey="products"
                  fill="#16a34a"
                  radius={[6, 6, 0, 0]}
                />

              </BarChart>
            </ResponsiveContainer>
          </div>

        </div>

        {/* Freshness chart */}
        <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">

          <h2 className="text-lg font-semibold text-gray-800">
            Freshness Distribution
          </h2>

          <p className="mb-5 text-sm text-gray-500">
            Product condition distribution
          </p>

          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>

                <Pie
                  data={freshnessData}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  outerRadius={90}
                  label
                >
                  {freshnessData.map((entry, index) => (
                    <Cell
                      key={entry.status}
                      fill={chartColors[index]}
                    />
                  ))}
                </Pie>

                <Tooltip />

                <Legend />

              </PieChart>
            </ResponsiveContainer>
          </div>

        </div>

      </div>

      {/* Food waste chart */}
      <div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">

        <h2 className="text-lg font-semibold text-gray-800">
          Estimated Food Waste Analysis
        </h2>

        <p className="mb-5 text-sm text-gray-500">
          Sample monthly food waste in kilograms
        </p>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={wasteData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="month" />

              <YAxis />

              <Tooltip />

              <Bar
                dataKey="waste"
                fill="#eab308"
                radius={[6, 6, 0, 0]}
              />

            </BarChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Information */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800">
        Analytics are currently calculated from sample data.
        Food waste figures are illustrative estimates, not actual measured waste.
      </div>

    </div>
  );
}

export default Analytics;
