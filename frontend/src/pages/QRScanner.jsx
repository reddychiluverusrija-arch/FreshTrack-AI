
import { useState } from "react";
import { Html5Qrcode } from "html5-qrcode";
import {
  Upload,
  QrCode,
  AlertCircle,
  Image,
  CheckCircle,
  X
} from "lucide-react";

function QRScanner() {
  const [message, setMessage] = useState(
    "Upload a product QR code screenshot or image."
  );

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [preview, setPreview] = useState("");

  async function scanImage(event) {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");
    setLoading(true);
    setMessage("Reading QR code...");

    const imageUrl = URL.createObjectURL(file);
    setPreview(imageUrl);

    const scanner = new Html5Qrcode("qr-image-reader");

    try {
      const decodedText = await scanner.scanFile(file, true);

      let scannedUrl;

      try {
        scannedUrl = new URL(decodedText);
      } catch {
        throw new Error("The QR code does not contain a valid URL.");
      }

      if (
        !["http:", "https:"].includes(scannedUrl.protocol) ||
        !scannedUrl.pathname.startsWith("/product/")
      ) {
        throw new Error(
          "This is not a FreshTrack AI product QR code."
        );
      }

      setMessage("QR code found! Opening product details...");

      window.location.assign(scannedUrl.href);

    } catch (err) {
      setError(
        err.message ||
        "Unable to read QR code. Please upload a clear image."
      );

      setMessage("Please try another QR code image.");

    } finally {
      setLoading(false);
      event.target.value = "";
    }
  }

  function clearImage() {
    setPreview("");
    setError("");
    setMessage("Upload a product QR code screenshot or image.");
  }

  return (
    <div className="space-y-6">

      {/* Page Heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Product QR Scanner
        </h1>

        <p className="mt-1 text-sm text-gray-500">
          Upload a QR code image to view food product details.
        </p>
      </div>

      {/* Scanner Card */}
      <div className="rounded-xl bg-white p-6 shadow-sm">

        <div className="mb-5 flex items-center gap-3">
          <QrCode size={25} className="text-green-600" />

          <h2 className="font-semibold text-gray-800">
            Scan Product QR Code
          </h2>
        </div>

        {/* Upload Area */}
        <div className="rounded-xl border-2 border-dashed border-green-300 p-8 text-center">

          <Upload
            size={40}
            className="mx-auto text-green-600"
          />

          <h3 className="mt-3 font-semibold text-gray-800">
            Upload QR Code Image
          </h3>

          <p className="mt-2 text-sm text-gray-500">
            Select a screenshot or image containing a FreshTrack AI QR code.
          </p>

          <label className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-green-600 px-5 py-3 text-white hover:bg-green-700">
            <Image size={18} />
            Choose QR Image

            <input
              type="file"
              accept="image/*"
              onChange={scanImage}
              className="hidden"
              disabled={loading}
            />
          </label>

          <div id="qr-image-reader" className="hidden"></div>

        </div>

        {/* Image Preview */}
        {preview && (
          <div className="mt-5 rounded-lg border p-4">

            <div className="mb-3 flex items-center justify-between">
              <p className="font-medium text-gray-700">
                Uploaded Image
              </p>

              <button
                onClick={clearImage}
                disabled={loading}
                className="text-gray-500 hover:text-red-600"
                title="Clear image"
              >
                <X size={20} />
              </button>
            </div>

            <img
              src={preview}
              alt="Uploaded QR code"
              className="mx-auto max-h-64 rounded-lg object-contain"
            />

          </div>
        )}

        {/* Loading */}
        {loading && (
          <p className="mt-4 text-center text-blue-600">
            Reading QR code...
          </p>
        )}

        {/* Error */}
        {error && (
          <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {/* Success / Status */}
        {!error && !loading && (
          <div className="mt-4 flex items-center justify-center gap-2 text-sm text-gray-500">
            <CheckCircle size={17} className="text-green-600" />
            {message}
          </div>
        )}

      </div>

      {/* Instructions */}
      <div className="rounded-xl bg-blue-50 p-5">

        <h3 className="font-semibold text-blue-800">
          How to use
        </h3>

        <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm text-blue-700">
          <li>Open the Products page.</li>
          <li>Click the QR icon for a product.</li>
          <li>Take a screenshot of the QR code.</li>
          <li>Open the QR Scanner page.</li>
          <li>Click Choose QR Image.</li>
          <li>Select your screenshot.</li>
          <li>The product details page will open automatically.</li>
        </ol>

      </div>

    </div>
  );
}

export default QRScanner;
