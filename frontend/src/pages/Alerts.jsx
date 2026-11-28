
import { useState } from "react";

import {
  AlertTriangle,
  Thermometer,
  CalendarDays,
  CheckCircle,
  Search,
  Bell,
} from "lucide-react";

// Sample alert data
const initialAlerts = [
  {
    id: 1,
    product: "Cheddar Cheese",
    batch: "FT1004",
    type: "Critical Freshness",
    message: "Freshness score has dropped to 25%.",
    priority: "High",
    date: "2026-11-28",
    status: "Active",
  },
  {
    id: 2,
    product: "Strawberries",
    batch: "FT1003",
    type: "Expiry Warning",
    message: "Product is approaching its expiry date.",
    priority: "High",
    date: "2026-11-28",
    status: "Active",
  },
  {
    id: 3,
    product: "Fresh Milk",
    batch: "FT1001",
    type: "Temperature Variation",
    message: "Simulated temperature is above the expected range.",
    priority: "Medium",
    date: "2026-11-28",
    status: "Active",
  },
  {
    id: 4,
    product: "Organic Tomatoes",
    batch: "FT1002",
    type: "Freshness Warning",
    message: "Freshness score needs monitoring.",
    priority: "Low",
    date: "2026-11-28",
    status: "Active",
  },
];

// Priority colors
function getPriorityStyle(priority) {
  if (priority === "High") {
    return "bg-red-100 text-red-700";
  }

  if (priority === "Medium") {
    return "bg-yellow-100 text-yellow-700";
  }

  return "bg-blue-100 text-blue-700";
}

// Alert icon
function getAlertIcon(type) {
  if (type === "Temperature Variation") {
    return Thermometer;
  }

  if (type === "Expiry Warning") {
    return CalendarDays;
  }

  return AlertTriangle;
}

function Alerts() {
  const [alerts, setAlerts] = useState(initialAlerts);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // Mark an alert as resolved
  function resolveAlert(id) {
    setAlerts(
      alerts.map((alert) =>
        alert.id === id
          ? { ...alert, status: "Resolved" }
          : alert
      )
    );
  }

  // Filter alerts
  const filteredAlerts = alerts.filter((alert) => {
    const matchesSearch =
      alert.product.toLowerCase().includes(search.toLowerCase()) ||
      alert.batch.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || alert.status === filter;

    return matchesSearch && matchesFilter;
  });

  const activeCount = alerts.filter(
    (alert) => alert.status === "Active"
  ).length;

  const resolvedCount = alerts.filter(
    (alert) => alert.status === "Resolved"
  ).length;

  const highCount = alerts.filter(
    (alert) =>
      alert.priority === "High" && alert.status === "Active"
  ).length;

  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Alerts Management
        </h1>

        <p className="mt-1 text-gray-500">
          Monitor food freshness, expiry and storage warnings.
        </p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Active Alerts</p>
            <Bell className="text-blue-600" />
          </div>

          <h2 className="mt-3 text-2xl font-bold text-gray-800">
            {activeCount}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">High Priority</p>
            <AlertTriangle className="text-red-600" />
          </div>

          <h2 className="mt-3 text-2xl font-bold text-gray-800">
            {highCount}
          </h2>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Resolved Alerts</p>
            <CheckCircle className="text-green-600" />
          </div>

          <h2 className="mt-3 text-2xl font-bold text-gray-800">
            {resolvedCount}
          </h2>
        </div>

      </div>

      {/* Search and filter */}
      <div className="flex flex-col gap-4 rounded-xl border bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">

        <div className="flex items-center gap-2 rounded-lg border px-3 py-2">
          <Search size={18} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search product or batch..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full outline-none sm:w-64"
          />
        </div>

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="rounded-lg border px-4 py-2 outline-none"
        >
          <option value="All">All Alerts</option>
          <option value="Active">Active</option>
          <option value="Resolved">Resolved</option>
        </select>

      </div>

      {/* Alerts list */}
      <div className="rounded-xl border bg-white p-5 shadow-sm">

        <h2 className="mb-5 text-lg font-semibold text-gray-800">
          Recent Alerts
        </h2>

        <div className="space-y-4">

          {filteredAlerts.length > 0 ? (
            filteredAlerts.map((alert) => {
              const Icon = getAlertIcon(alert.type);

              return (
                <div
                  key={alert.id}
                  className="flex flex-col gap-4 rounded-lg border p-4 md:flex-row md:items-center md:justify-between"
                >

                  <div className="flex gap-3">

                    <div className="h-fit rounded-lg bg-gray-100 p-3">
                      <Icon size={22} className="text-gray-700" />
                    </div>

                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {alert.product}
                      </h3>

                      <p className="text-sm text-gray-500">
                        Batch: {alert.batch}
                      </p>

                      <p className="mt-1 text-sm font-medium text-gray-700">
                        {alert.type}
                      </p>

                      <p className="mt-1 text-sm text-gray-500">
                        {alert.message}
                      </p>

                      <p className="mt-2 text-xs text-gray-400">
                        Date: {alert.date}
                      </p>
                    </div>

                  </div>

                  <div className="flex flex-wrap items-center gap-3">

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${getPriorityStyle(
                        alert.priority
                      )}`}
                    >
                      {alert.priority} Priority
                    </span>

                    {alert.status === "Active" ? (
                      <button
                        onClick={() => resolveAlert(alert.id)}
                        className="rounded-lg bg-green-600 px-4 py-2 text-sm text-white hover:bg-green-700"
                      >
                        Resolve
                      </button>
                    ) : (
                      <span className="flex items-center gap-1 text-sm font-medium text-green-600">
                        <CheckCircle size={17} />
                        Resolved
                      </span>
                    )}

                  </div>

                </div>
              );
            })
          ) : (
            <p className="py-8 text-center text-gray-500">
              No alerts found.
            </p>
          )}

        </div>
      </div>

      {/* Information */}
      <div className="rounded-lg border border-yellow-200 bg-yellow-50 p-4 text-sm text-yellow-800">
        These alerts are generated using sample and simulated product data.
        They are monitoring indicators, not confirmation of food safety.
      </div>

    </div>
  );
}

export default Alerts;
