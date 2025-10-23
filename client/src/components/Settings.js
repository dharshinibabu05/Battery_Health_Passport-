import React, { useState, useEffect, useContext } from "react";
import API from "../api";
import { Card, Spinner, Form } from "react-bootstrap";
import { ThemeContext } from "../context/ThemeContext";

function Settings({ userId }) {
  const { setTheme } = useContext(ThemeContext);

  // Initialize settings with all fields present
  const [settings, setSettings] = useState({
    name: "",
    email: "",
    evDetails: { model: "", batteryId: "" },
    preferences: { theme: "light", temperatureUnit: "°C" },
  });

  const [loading, setLoading] = useState(true);
  const [isDirty, setIsDirty] = useState(false);

  // Fetch settings from backend or localStorage
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        const res = await API.get(`/api/settings/${userId}`);
        const data = res.data;

        if (data) {
          const safeData = {
            name: data.name || "",
            email: data.email || "",
            evDetails: {
              model: data.evDetails?.model || "",
              batteryId: data.evDetails?.batteryId || "",
            },
            preferences: {
              theme: data.preferences?.theme || "light",
              temperatureUnit: data.preferences?.temperatureUnit || "°C",
            },
          };
          setSettings(safeData);
          setTheme(safeData.preferences.theme);
          localStorage.setItem(`settings_${userId}`, JSON.stringify(safeData));
        } else {
          // fallback to localStorage
          const saved = localStorage.getItem(`settings_${userId}`);
          if (saved) {
            const parsed = JSON.parse(saved);
            setSettings(parsed);
            setTheme(parsed.preferences.theme);
          }
        }
      } catch (err) {
        console.error("Failed to fetch settings:", err);
        const saved = localStorage.getItem(`settings_${userId}`);
        if (saved) {
          const parsed = JSON.parse(saved);
          setSettings(parsed);
          setTheme(parsed.preferences.theme);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchSettings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId, setTheme]);

  // Auto-save when settings change
  useEffect(() => {
    if (!isDirty) return;

    const timer = setTimeout(async () => {
      try {
        // Ensure nested objects exist before sending
        const payload = {
          name: settings.name,
          email: settings.email,
          evDetails: {
            model: settings.evDetails?.model || "",
            batteryId: settings.evDetails?.batteryId || "",
          },
          preferences: {
            theme: settings.preferences?.theme || "light",
            temperatureUnit: settings.preferences?.temperatureUnit || "°C",
          },
        };

        await API.put(`/api/settings/${userId}`, payload);
        setTheme(payload.preferences.theme);
        localStorage.setItem(`settings_${userId}`, JSON.stringify(payload));
        setIsDirty(false);
      } catch (err) {
        console.error("Failed to save settings:", err);
      }
    }, 800);

    return () => clearTimeout(timer);
  }, [settings, isDirty, setTheme, userId]);

  // Update nested fields
  const handleChange = (section, key, value) => {
    setSettings((prev) => ({
      ...prev,
      [section]: { ...(prev[section] || {}), [key]: value },
    }));
    setIsDirty(true);
    if (section === "preferences" && key === "theme") setTheme(value);
  };

  // Update top-level fields
  const handleTopChange = (key, value) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setIsDirty(true);
  };

  if (loading)
    return (
      <div className="text-center mt-5">
        <Spinner animation="border" /> Loading settings...
      </div>
    );

  return (
    <div className="container mt-4">
      <h3 className="mb-4">⚙️ Settings</h3>

      {/* Profile */}
      <Card className="mb-3 shadow-sm">
        <Card.Body>
          <h6 className="text-muted">Profile</h6>
          <div className="d-flex justify-content-between align-items-center py-2 border-bottom">
            <span>Name</span>
            <input
              className="form-control w-50 border-0 text-end"
              type="text"
              value={settings.name}
              onChange={(e) => handleTopChange("name", e.target.value)}
            />
          </div>
          <div className="d-flex justify-content-between align-items-center py-2">
            <span>Email</span>
            <input
              className="form-control w-50 border-0 text-end"
              type="email"
              value={settings.email}
              onChange={(e) => handleTopChange("email", e.target.value)}
            />
          </div>
        </Card.Body>
      </Card>

      {/* EV Details */}
      <Card className="mb-3 shadow-sm">
        <Card.Body>
          <h6 className="text-muted">EV Details</h6>
          <div className="d-flex justify-content-between align-items-center py-2 border-bottom">
            <span>EV Model</span>
            <input
              className="form-control w-50 border-0 text-end"
              type="text"
              value={settings.evDetails.model}
              onChange={(e) => handleChange("evDetails", "model", e.target.value)}
            />
          </div>
          <div className="d-flex justify-content-between align-items-center py-2">
            <span>Battery ID</span>
            <input
              className="form-control w-50 border-0 text-end"
              type="text"
              value={settings.evDetails.batteryId}
              onChange={(e) => handleChange("evDetails", "batteryId", e.target.value)}
            />
          </div>
        </Card.Body>
      </Card>

      {/* Preferences */}
      <Card className="shadow-sm">
        <Card.Body>
          <h6 className="text-muted">Preferences</h6>
          <div className="d-flex justify-content-between align-items-center py-2 border-bottom">
            <span>Dark Mode</span>
            <Form.Check
              type="switch"
              id="theme-switch"
              checked={settings.preferences.theme === "dark"}
              onChange={(e) =>
                handleChange("preferences", "theme", e.target.checked ? "dark" : "light")
              }
            />
          </div>
          <div className="d-flex justify-content-between align-items-center py-2">
            <span>Use Fahrenheit</span>
            <Form.Check
              type="switch"
              id="temp-switch"
              checked={settings.preferences.temperatureUnit === "°F"}
              onChange={(e) =>
                handleChange(
                  "preferences",
                  "temperatureUnit",
                  e.target.checked ? "°F" : "°C"
                )
              }
            />
          </div>
        </Card.Body>
      </Card>
    </div>
  );
}

export default Settings;
