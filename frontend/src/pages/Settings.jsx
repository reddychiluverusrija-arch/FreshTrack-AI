
import { useState } from "react";
import {
  Settings as SettingsIcon,
  User,
  Bell,
  Thermometer,
  Save,
  RotateCcw
} from "lucide-react";

function Settings() {

  const [settings, setSettings] = useState({
    username: "Admin",
    email: "admin@freshtrack.ai",
    notifications: true,
    expiryAlerts: true,
    freshnessAlerts: true,
    temperatureLimit: 8
  });

  function handleChange(event) {

    const { name, value, type, checked } = event.target;

    setSettings({
      ...settings,
      [name]: type === "checkbox" ? checked : value
    });

  }

  function handleSave() {
    alert("Settings saved successfully!");
  }

  function handleReset() {

    setSettings({
      username: "Admin",
      email: "admin@freshtrack.ai",
      notifications: true,
      expiryAlerts: true,
      freshnessAlerts: true,
      temperatureLimit: 8
    });

  }

  return (

    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Settings
        </h1>

        <p className="text-gray-500">
          Manage your FreshTrack AI application settings
        </p>
      </div>

      {/* Profile settings */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">

        <div className="flex items-center gap-3 mb-5">
          <User className="text-green-600" size={24} />

          <h2 className="text-lg font-bold">
            Profile Settings
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-5">

          <div>
            <label className="block text-sm font-medium mb-2">
              Username
            </label>

            <input
              type="text"
              name="username"
              value={settings.username}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={settings.email}
              onChange={handleChange}
              className="w-full border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

        </div>

      </div>

      {/* Notification settings */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">

        <div className="flex items-center gap-3 mb-5">
          <Bell className="text-green-600" size={24} />

          <h2 className="text-lg font-bold">
            Notification Settings
          </h2>
        </div>

        <div className="space-y-5">

          <label className="flex items-center justify-between gap-4">
            <div>
              <p className="font-medium">Enable Notifications</p>
              <p className="text-sm text-gray-500">
                Enable application alerts
              </p>
            </div>

            <input
              type="checkbox"
              name="notifications"
              checked={settings.notifications}
              onChange={handleChange}
              className="w-5 h-5 accent-green-600"
            />
          </label>

          <hr />

          <label className="flex items-center justify-between gap-4">
            <div>
              <p className="font-medium">Expiry Alerts</p>
              <p className="text-sm text-gray-500">
                Receive alerts when products approach expiry
              </p>
            </div>

            <input
              type="checkbox"
              name="expiryAlerts"
              checked={settings.expiryAlerts}
              onChange={handleChange}
              className="w-5 h-5 accent-green-600"
            />
          </label>

          <hr />

          <label className="flex items-center justify-between gap-4">
            <div>
              <p className="font-medium">Freshness Alerts</p>
              <p className="text-sm text-gray-500">
                Receive alerts for low freshness estimates
              </p>
            </div>

            <input
              type="checkbox"
              name="freshnessAlerts"
              checked={settings.freshnessAlerts}
              onChange={handleChange}
              className="w-5 h-5 accent-green-600"
            />
          </label>

        </div>

      </div>

      {/* Monitoring settings */}
      <div className="bg-white p-6 rounded-xl shadow-sm border">

        <div className="flex items-center gap-3 mb-5">
          <Thermometer className="text-green-600" size={24} />

          <h2 className="text-lg font-bold">
            Monitoring Settings
          </h2>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">
            Temperature Alert Limit (°C)
          </label>

          <input
            type="number"
            name="temperatureLimit"
            value={settings.temperatureLimit}
            onChange={handleChange}
            className="w-full md:w-1/2 border rounded-lg p-3 outline-none focus:ring-2 focus:ring-green-500"
          />

          <p className="text-sm text-gray-500 mt-2">
            This is a configurable demo threshold, not a universal food-safety limit.
          </p>
        </div>

      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap gap-3">

        <button
          onClick={handleSave}
          className="flex items-center gap-2 bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700"
        >
          <Save size={18} />
          Save Settings
        </button>

        <button
          onClick={handleReset}
          className="flex items-center gap-2 bg-gray-200 text-gray-700 px-5 py-3 rounded-lg hover:bg-gray-300"
        >
          <RotateCcw size={18} />
          Reset
        </button>

      </div>

    </div>

  );

}

export default Settings;
