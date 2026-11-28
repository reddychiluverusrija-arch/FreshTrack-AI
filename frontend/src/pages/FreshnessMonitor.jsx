
import { useState } from "react";
import {
  Activity,
  Thermometer,
  Droplets,
  Leaf,
  AlertTriangle,
  RefreshCw
} from "lucide-react";

const initialData = [
  {
    id: 1,
    name: "Fresh Milk",
    batch: "FT1001",
    category: "Dairy Products",
    temperature: 4,
    humidity: 65,
    freshness: 92,
    status: "Fresh"
  },
  {
    id: 2,
    name: "Organic Tomatoes",
    batch: "FT1002",
    category: "Vegetables",
    temperature: 12,
    humidity: 75,
    freshness: 76,
    status: "Good"
  },
  {
    id: 3,
    name: "Strawberries",
    batch: "FT1003",
    category: "Fruits",
    temperature: 18,
    humidity: 88,
    freshness: 38,
    status: "Critical"
  },
  {
    id: 4,
    name: "Cheddar Cheese",
    batch: "FT1004",
    category: "Dairy Products",
    temperature: 5,
    humidity: 60,
    freshness: 85,
    status: "Fresh"
  }
];

function FreshnessMonitor() {
  const [products, setProducts] = useState(initialData);

  const freshCount = products.filter(
    (p) => p.status === "Fresh"
  ).length;

  const goodCount = products.filter(
    (p) => p.status === "Good"
  ).length;

  const criticalCount = products.filter(
    (p) => p.status === "Critical"
  ).length;

  const averageFreshness = products.length
    ? Math.round(
        products.reduce((total, p) => total + p.freshness, 0) /
          products.length
      )
    : 0;

  function getStatusStyle(status) {
    if (status === "Fresh") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Good") {
      return "bg-yellow-100 text-yellow-700";
    }

    return "bg-red-100 text-red-700";
  }

  function simulateReadings() {
    const updatedProducts = products.map((product) => {
      const change = Math.floor(Math.random() * 11) - 5;

      const freshness = Math.max(
        0,
        Math.min(100, product.freshness + change)
      );

      let status = "Critical";

      if (freshness >= 80) {
        status = "Fresh";
      } else if (freshness >= 50) {
        status = "Good";
      }

      return {
        ...product,
        freshness,
        temperature: Number(
          (
            product.temperature +
            (Math.random() * 2 - 1)
          ).toFixed(1)
        ),
        humidity: Math.max(
          0,
          Math.min(
            100,
            Math.round(product.humidity + Math.random() * 6 - 3)
          )
        ),
        status
      };
    });

    setProducts(updatedProducts);
  }

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Freshness Monitor
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Monitor estimated food freshness using simulated readings.
          </p>
        </div>

        <button
          onClick={simulateReadings}
          className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-white hover:bg-green-700"
        >
          <RefreshCw size={18} />
          Simulate Readings
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <SummaryCard
          title="Average Freshness"
          value={`${averageFreshness}%`}
          icon={<Activity size={25} />}
          color="text-blue-600"
        />

        <SummaryCard
          title="Fresh Products"
          value={freshCount}
          icon={<Leaf size={25} />}
          color="text-green-600"
        />

        <SummaryCard
          title="Good Products"
          value={goodCount}
          icon={<Activity size={25} />}
          color="text-yellow-600"
        />

        <SummaryCard
          title="Critical Products"
          value={criticalCount}
          icon={<AlertTriangle size={25} />}
          color="text-red-600"
        />

      </div>

      {/* Product Monitoring */}
      <div className="rounded-xl border bg-white shadow-sm">

        <div className="border-b p-5">
          <h2 className="text-lg font-semibold text-gray-800">
            Product Freshness Details
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            Current simulated product readings and estimated freshness.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">

            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4">Product</th>
                <th className="px-5 py-4">Temperature</th>
                <th className="px-5 py-4">Humidity</th>
                <th className="px-5 py-4">Freshness</th>
                <th className="px-5 py-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id} className="border-t">

                  <td className="px-5 py-4">
                    <p className="font-medium text-gray-800">
                      {product.name}
                    </p>

                    <p className="text-xs text-gray-500">
                      {product.batch}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Thermometer
                        size={18}
                        className="text-orange-500"
                      />
                      {product.temperature} °C
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <Droplets
                        size={18}
                        className="text-blue-500"
                      />
                      {product.humidity}%
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-20 overflow-hidden rounded-full bg-gray-200">
                        <div
                          className="h-full rounded-full bg-green-500"
                          style={{
                            width: `${product.freshness}%`
                          }}
                        />
                      </div>

                      <span>{product.freshness}%</span>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-medium ${getStatusStyle(
                        product.status
                      )}`}
                    >
                      {product.status}
                    </span>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

      {/* Alerts */}
      <div className="rounded-xl border bg-white p-5 shadow-sm">

        <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-gray-800">
          <AlertTriangle className="text-red-500" />
          Products Requiring Attention
        </h2>

        {products.filter((p) => p.status === "Critical").length === 0 ? (
          <p className="text-sm text-gray-500">
            No critical products currently.
          </p>
        ) : (
          products
            .filter((p) => p.status === "Critical")
            .map((product) => (
              <div
                key={product.id}
                className="mb-2 rounded-lg bg-red-50 p-3"
              >
                <p className="font-medium text-red-700">
                  {product.name} ({product.batch})
                </p>

                <p className="mt-1 text-sm text-red-600">
                  Critical estimated freshness score: {product.freshness}%.
                  Review this product and inspect it before any further use.
                </p>
              </div>
            ))
        )}

      </div>

      <p className="text-xs text-gray-500">
        Demo data: temperature, humidity and freshness values are simulated.
        These estimates do not establish food safety or guarantee
        suitability for consumption.
      </p>

    </div>
  );
}

function SummaryCard({ title, value, icon, color }) {
  return (
    <div className="rounded-xl border bg-white p-5 shadow-sm">
      <div className="flex items-center gap-3">
        <div className={color}>
          {icon}
        </div>

        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h2 className="text-2xl font-bold text-gray-800">
            {value}
          </h2>
        </div>
      </div>
    </div>
  );
}

export default FreshnessMonitor;
