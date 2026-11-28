
import { useState } from "react";

import {
  LayoutDashboard,
  Package,
  QrCode,
  Activity,
  Bell,
  BarChart3,
  Settings,
  Leaf,
  Menu,
  X,
  Search,
  AlertTriangle,
  Thermometer,
  Clock
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import Products from "./pages/Products";
import QRScanner from "./pages/QRScanner";
import ProductDetails from "./pages/ProductDetails";
import FreshnessMonitor from "./pages/FreshnessMonitor";
import Alerts from "./pages/Alerts";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

// Dashboard sample data
const chartData = [
  { day: "Mon", freshness: 85 },
  { day: "Tue", freshness: 82 },
  { day: "Wed", freshness: 88 },
  { day: "Thu", freshness: 75 },
  { day: "Fri", freshness: 90 },
  { day: "Sat", freshness: 86 },
  { day: "Sun", freshness: 92 }
];

// Sidebar menu items
const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Products", icon: Package },
  { name: "QR Scanner", icon: QrCode },
  { name: "Freshness Monitor", icon: Activity },
  { name: "Alerts", icon: Bell },
  { name: "Analytics", icon: BarChart3 },
  { name: "Settings", icon: Settings }
];

// Dashboard component
function Dashboard() {

  return (

    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard
        </h1>

        <p className="text-gray-500">
          Welcome to FreshTrack AI
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <Package className="text-green-600 mb-3" size={28} />
          <p className="text-gray-500">Total Products</p>
          <h2 className="text-3xl font-bold">165</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <Leaf className="text-green-600 mb-3" size={28} />
          <p className="text-gray-500">Fresh Products</p>
          <h2 className="text-3xl font-bold">65</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <AlertTriangle className="text-red-500 mb-3" size={28} />
          <p className="text-gray-500">Critical Products</p>
          <h2 className="text-3xl font-bold">3</h2>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border">
          <Bell className="text-yellow-500 mb-3" size={28} />
          <p className="text-gray-500">Active Alerts</p>
          <h2 className="text-3xl font-bold">4</h2>
        </div>

      </div>

      {/* Freshness chart */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">

        <h2 className="text-lg font-bold mb-5">
          Freshness Overview
        </h2>

        <div className="h-72">

          <ResponsiveContainer width="100%" height="100%">

            <AreaChart data={chartData}>

              <CartesianGrid strokeDasharray="3 3" />

              <XAxis dataKey="day" />

              <YAxis domain={[0, 100]} />

              <Tooltip />

              <Area
                type="monotone"
                dataKey="freshness"
                stroke="#16a34a"
                fill="#bbf7d0"
              />

            </AreaChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* Recent alerts */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">

        <h2 className="text-lg font-bold mb-4">
          Recent Alerts
        </h2>

        <div className="space-y-4">

          <div className="flex items-center gap-3">
            <AlertTriangle className="text-red-500" />

            <div>
              <p className="font-medium">Strawberries</p>
              <p className="text-sm text-gray-500">
                Critical freshness level
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Thermometer className="text-yellow-500" />

            <div>
              <p className="font-medium">Fresh Milk</p>
              <p className="text-sm text-gray-500">
                Temperature variation
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Clock className="text-orange-500" />

            <div>
              <p className="font-medium">Organic Tomatoes</p>
              <p className="text-sm text-gray-500">
                Expiry date approaching
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>

  );
}

// Coming soon component
function ComingSoon({ page }) {

  return (

    <div className="bg-white rounded-xl p-10 text-center shadow-sm border">

      <h1 className="text-2xl font-bold text-gray-800 mb-2">
        {page}
      </h1>

      <p className="text-gray-500">
        This module is coming soon.
      </p>

    </div>

  );
}

// Main application
function App() {

  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [search, setSearch] = useState("");

  // Display product details when QR code is scanned
  if (window.location.pathname.startsWith("/product/")) {
    return <ProductDetails />;
  }

  // Display selected page
  function renderPage() {

    switch (activePage) {

      case "Dashboard":
        return <Dashboard />;

      case "Products":
        return <Products />;

      case "QR Scanner":
        return <QRScanner />;

      case "Freshness Monitor":
        return <FreshnessMonitor />;

      case "Alerts":
        return <Alerts />;

      case "Analytics":
        return <Analytics />;

      case "Settings":
        return <Settings />;

      default:
        return <Dashboard />;

    }

  }

  return (

    <div className="min-h-screen bg-gray-50 flex">

      {/* Sidebar */}
      <aside
        className={`fixed md:static z-40 w-64 min-h-screen bg-white border-r transform transition-transform duration-300 ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full md:translate-x-0"
        }`}
      >

        {/* Logo */}
        <div className="p-6 flex items-center justify-between">

          <div className="flex items-center gap-2">

            <Leaf className="text-green-600" size={30} />

            <h1 className="text-xl font-bold text-green-700">
              FreshTrack AI
            </h1>

          </div>

          <button
            className="md:hidden"
            onClick={() => setSidebarOpen(false)}
          >
            <X />
          </button>

        </div>

        {/* Navigation menu */}
        <nav className="px-4 space-y-2">

          {menuItems.map((item) => {

            const Icon = item.icon;

            return (

              <button
                key={item.name}
                onClick={() => {
                  setActivePage(item.name);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition ${
                  activePage === item.name
                    ? "bg-green-100 text-green-700 font-semibold"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >

                <Icon size={20} />

                {item.name}

              </button>

            );

          })}

        </nav>

      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0">

        {/* Top navbar */}
        <header className="bg-white border-b px-4 md:px-8 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <button
              className="md:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu />
            </button>

            <h2 className="font-semibold text-gray-700">
              {activePage}
            </h2>

          </div>

          {/* Search and profile */}
          <div className="flex items-center gap-3">

            <div className="hidden sm:flex items-center bg-gray-100 rounded-lg px-3 py-2">

              <Search size={18} className="text-gray-400" />

              <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-transparent outline-none px-2 w-32 md:w-48"
              />

            </div>

            <div className="w-9 h-9 rounded-full bg-green-100 text-green-700 flex items-center justify-center font-bold">
              F
            </div>

          </div>

        </header>

        {/* Selected page */}
        <main className="p-4 md:p-8">

          {renderPage()}

        </main>

      </div>

    </div>

  );

}

export default App;

