
import { useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import {
  Plus,
  Search,
  QrCode,
  Trash2,
  X,
  Package,
  CalendarDays,
  Leaf,
  Eye
} from "lucide-react";

// Replace this IP if your laptop IP address changes
const APP_BASE_URL = "http://192.168.0.19:5173";

// Sample product data
const initialProducts = [
  {
    id: 1,
    name: "Fresh Milk",
    batch: "FT1001",
    category: "Dairy Products",
    expiry: "2026-12-03",
    freshness: 92,
    status: "Fresh"
  },
  {
    id: 2,
    name: "Organic Tomatoes",
    batch: "FT1002",
    category: "Vegetables",
    expiry: "2026-12-01",
    freshness: 76,
    status: "Good"
  },
  {
    id: 3,
    name: "Strawberries",
    batch: "FT1003",
    category: "Fruits",
    expiry: "2026-11-29",
    freshness: 38,
    status: "Critical"
  },
  {
    id: 4,
    name: "Cheddar Cheese",
    batch: "FT1004",
    category: "Dairy Products",
    expiry: "2026-12-08",
    freshness: 85,
    status: "Fresh"
  }
];

// Generate product details URL for QR code
function getProductUrl(product) {
  const details = new URLSearchParams({
    name: product.name,
    batch: product.batch,
    category: product.category,
    expiry: product.expiry,
    freshness: String(product.freshness),
    status: product.status
  });

  return `${APP_BASE_URL}/product/${encodeURIComponent(
    product.batch
  )}?${details.toString()}`;
}

function Products() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState("");

  const [showAddModal, setShowAddModal] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);

  const [selectedProduct, setSelectedProduct] = useState(null);

  const [newProduct, setNewProduct] = useState({
    name: "",
    batch: "",
    category: "",
    expiry: "",
    freshness: 90,
    status: "Fresh"
  });

  // Add new product
  function handleAddProduct(e) {
    e.preventDefault();

    const batchExists = products.some(
      (product) =>
        product.batch.toLowerCase() === newProduct.batch.trim().toLowerCase()
    );

    if (batchExists) {
      alert("Batch ID already exists. Please enter a different Batch ID.");
      return;
    }

    const product = {
      ...newProduct,
      id: Date.now(),
      name: newProduct.name.trim(),
      batch: newProduct.batch.trim()
    };

    setProducts([...products, product]);

    setNewProduct({
      name: "",
      batch: "",
      category: "",
      expiry: "",
      freshness: 90,
      status: "Fresh"
    });

    setShowAddModal(false);
  }

  // Delete product
  function handleDeleteProduct(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmDelete) {
      setProducts(products.filter((product) => product.id !== id));
    }
  }

  // Open QR code popup
  function handleShowQR(product) {
    setSelectedProduct(product);
    setShowQRModal(true);
  }

  // Search products
  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.batch} ${product.category}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // Freshness status style
  function getStatusStyle(status) {
    if (status === "Fresh") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Good") {
      return "bg-yellow-100 text-yellow-700";
    }

    return "bg-red-100 text-red-700";
  }

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Product Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage food products and generate QR codes.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-white hover:bg-green-700"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <Package className="text-blue-600" size={25} />
            <div>
              <p className="text-sm text-gray-500">Total Products</p>
              <h2 className="text-2xl font-bold">{products.length}</h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <Leaf className="text-green-600" size={25} />
            <div>
              <p className="text-sm text-gray-500">Fresh Products</p>
              <h2 className="text-2xl font-bold">
                {products.filter((p) => p.status === "Fresh").length}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <Eye className="text-yellow-600" size={25} />
            <div>
              <p className="text-sm text-gray-500">Good Products</p>
              <h2 className="text-2xl font-bold">
                {products.filter((p) => p.status === "Good").length}
              </h2>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-white p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <CalendarDays className="text-red-600" size={25} />
            <div>
              <p className="text-sm text-gray-500">Critical Products</p>
              <h2 className="text-2xl font-bold">
                {products.filter((p) => p.status === "Critical").length}
              </h2>
            </div>
          </div>
        </div>

      </div>

      {/* Search */}
      <div className="rounded-xl border bg-white p-4 shadow-sm">
        <div className="relative">
          <Search
            size={19}
            className="absolute left-3 top-3 text-gray-400"
          />

          <input
            type="text"
            placeholder="Search by product name, batch ID or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border py-2.5 pl-10 pr-4 outline-none focus:border-green-500"
          />
        </div>
      </div>

      {/* Product Table */}
      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <div className="border-b p-5">
          <h2 className="text-lg font-semibold text-gray-800">
            Food Products
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left text-sm">

            <thead className="bg-gray-50 text-gray-600">
              <tr>
                <th className="px-5 py-4">Product</th>
                <th className="px-5 py-4">Batch ID</th>
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Expiry Date</th>
                <th className="px-5 py-4">Freshness</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredProducts.map((product) => (
                <tr
                  key={product.id}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="px-5 py-4 font-medium text-gray-800">
                    {product.name}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {product.batch}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {product.category}
                  </td>

                  <td className="px-5 py-4 text-gray-600">
                    {product.expiry}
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

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">

                      <button
                        onClick={() => handleShowQR(product)}
                        title="Generate QR Code"
                        className="text-green-600 hover:text-green-800"
                      >
                        <QrCode size={20} />
                      </button>

                      <button
                        onClick={() => handleDeleteProduct(product.id)}
                        title="Delete Product"
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={19} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))}

              {filteredProducts.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="px-5 py-8 text-center text-gray-500"
                  >
                    No products found.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>
      </div>

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-800">
                Add New Product
              </h2>

              <button
                onClick={() => setShowAddModal(false)}
                className="text-gray-500 hover:text-gray-800"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleAddProduct} className="space-y-4">

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Product Name
                </label>

                <input
                  type="text"
                  required
                  value={newProduct.name}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      name: e.target.value
                    })
                  }
                  placeholder="Enter product name"
                  className="w-full rounded-lg border p-2.5 outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Batch ID
                </label>

                <input
                  type="text"
                  required
                  value={newProduct.batch}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      batch: e.target.value
                    })
                  }
                  placeholder="Example: FT1005"
                  className="w-full rounded-lg border p-2.5 outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Category
                </label>

                <select
                  required
                  value={newProduct.category}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      category: e.target.value
                    })
                  }
                  className="w-full rounded-lg border p-2.5 outline-none focus:border-green-500"
                >
                  <option value="">Select category</option>
                  <option value="Dairy Products">Dairy Products</option>
                  <option value="Fruits">Fruits</option>
                  <option value="Vegetables">Vegetables</option>
                  <option value="Meat">Meat</option>
                  <option value="Bakery">Bakery</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Expiry Date
                </label>

                <input
                  type="date"
                  required
                  value={newProduct.expiry}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      expiry: e.target.value
                    })
                  }
                  className="w-full rounded-lg border p-2.5 outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Freshness Score
                </label>

                <input
                  type="number"
                  min="0"
                  max="100"
                  required
                  value={newProduct.freshness}
                  onChange={(e) => {
                    const freshness = Number(e.target.value);

                    setNewProduct({
                      ...newProduct,
                      freshness,
                      status:
                        freshness >= 80
                          ? "Fresh"
                          : freshness >= 50
                          ? "Good"
                          : "Critical"
                    });
                  }}
                  className="w-full rounded-lg border p-2.5 outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium">
                  Freshness Status
                </label>

                <select
                  value={newProduct.status}
                  onChange={(e) =>
                    setNewProduct({
                      ...newProduct,
                      status: e.target.value
                    })
                  }
                  className="w-full rounded-lg border p-2.5 outline-none focus:border-green-500"
                >
                  <option value="Fresh">Fresh</option>
                  <option value="Good">Good</option>
                  <option value="Critical">Critical</option>
                </select>
              </div>

              <div className="flex justify-end gap-3 pt-3">

                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-lg border px-4 py-2 text-gray-600 hover:bg-gray-100"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-green-600 px-5 py-2 text-white hover:bg-green-700"
                >
                  Add Product
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

      {/* QR Code Modal */}
      {showQRModal && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

          <div className="w-full max-w-md rounded-xl bg-white p-6 text-center shadow-xl">

            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-800">
                Product QR Code
              </h2>

              <button
                onClick={() => setShowQRModal(false)}
                className="text-gray-500 hover:text-gray-800"
              >
                <X size={22} />
              </button>
            </div>

            <p className="mb-1 font-semibold text-gray-800">
              {selectedProduct.name}
            </p>

            <p className="mb-5 text-sm text-gray-500">
              Batch ID: {selectedProduct.batch}
            </p>

            <div className="flex justify-center rounded-lg bg-white p-4">
              <QRCodeSVG
                value={getProductUrl(selectedProduct)}
                size={220}
                level="H"
                includeMargin={true}
              />
            </div>

            <p className="mt-4 text-sm text-gray-600">
              Scan this QR code using Google Lens or upload its image in the
              FreshTrack AI QR Scanner.
            </p>

            <p className="mt-2 break-all text-xs text-gray-400">
              {getProductUrl(selectedProduct)}
            </p>

            <button
              onClick={() => setShowQRModal(false)}
              className="mt-5 w-full rounded-lg bg-green-600 py-2.5 text-white hover:bg-green-700"
            >
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default Products;
