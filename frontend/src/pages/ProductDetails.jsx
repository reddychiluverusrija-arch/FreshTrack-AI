
import { Package, CalendarDays, Leaf, AlertTriangle } from "lucide-react";

function ProductDetails() {
  // Get product details from the QR code URL
  const params = new URLSearchParams(window.location.search);

  const name = params.get("name");
  const batch = params.get("batch");
  const category = params.get("category");
  const expiry = params.get("expiry");
  const freshness = Number(params.get("freshness"));
  const status = params.get("status");

  // Check whether product details are available
  const productFound = name && batch && category && expiry && params.has("freshness") && status;

  if (!productFound) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-5">
        <div className="bg-white p-8 rounded-xl shadow text-center">
          <Package size={45} className="mx-auto text-gray-400 mb-3" />
          <h1 className="text-xl font-bold">Product Not Found</h1>
          <p className="text-gray-500 mt-2">
            Product information is not available.
          </p>
        </div>
      </div>
    );
  }

  // Set status color
  let statusColor = "text-green-600 bg-green-100";

  if (status === "Good") {
    statusColor = "text-yellow-700 bg-yellow-100";
  } else if (status === "Critical") {
    statusColor = "text-red-600 bg-red-100";
  }

  return (
    <div className="min-h-screen bg-gray-50 p-5">

      <div className="max-w-xl mx-auto">

        {/* Header */}
        <div className="text-center mb-6">
          <div className="text-green-600 text-3xl font-bold">
            FreshTrack AI
          </div>

          <p className="text-gray-500 mt-2">
            Smart Food Packaging and Shelf-Life Analytics
          </p>
        </div>

        {/* Product details */}
        <div className="bg-white rounded-2xl shadow-sm border p-6">

          <div className="flex items-center gap-3 mb-5">
            <div className="bg-green-100 p-3 rounded-xl">
              <Package className="text-green-600" size={28} />
            </div>

            <div>
              <h1 className="text-2xl font-bold text-gray-800">
                {name}
              </h1>

              <p className="text-gray-500 text-sm">
                Batch Number: {batch}
              </p>
            </div>
          </div>

          <div className="border-t border-b py-5 space-y-4">

            <div className="flex justify-between">
              <span className="text-gray-500">Category</span>
              <span className="font-medium">{category}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Expiry Date</span>
              <span className="font-medium">{expiry}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-500">Freshness Status</span>

              <span className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor}`}>
                {status}
              </span>
            </div>

          </div>

          {/* Freshness score */}
          <div className="mt-6">
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-semibold text-gray-800">
                Estimated Freshness Score
              </h2>

              <span className="text-2xl font-bold text-green-600">
                {freshness}%
              </span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-green-500 h-3 rounded-full"
                style={{
                  width: `${Math.min(100, Math.max(0, freshness))}%`
                }}
              ></div>
            </div>
          </div>

          {/* Information warning */}
          <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex gap-2 items-start">
              <AlertTriangle className="text-yellow-600 shrink-0" size={20} />

              <p className="text-sm text-yellow-800">
                This freshness score is a software-based estimate using
                product information and simulated storage readings.
                It does not guarantee food safety. Check the product
                and follow food-safety guidance before consumption.
              </p>
            </div>
          </div>

        </div>

        {/* Footer */}
        <p className="text-center text-gray-400 text-sm mt-5">
          Powered by FreshTrack AI
        </p>

      </div>
    </div>
  );
}

export default ProductDetails;
