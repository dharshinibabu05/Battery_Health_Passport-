import React, { useState, useEffect } from "react";
import API from "../api";
import { Card, Button, Form, Spinner, Alert } from "react-bootstrap";

function Passport() {
  const [batteryId, setBatteryId] = useState("");
  const [passport, setPassport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Restore last fetched passport on mount
  useEffect(() => {
    const savedPassport = localStorage.getItem("lastPassport");
    const savedBatteryId = localStorage.getItem("lastBatteryId");
    if (savedPassport && savedBatteryId) {
      setPassport(JSON.parse(savedPassport));
      setBatteryId(savedBatteryId);
    }
  }, []);

  const fetchPassport = async () => {
    if (!batteryId) return;
    try {
      setLoading(true);
      setError("");
      const res = await API.get(`/api/passport/${batteryId}`);
      setPassport(res.data);

      // Save to localStorage
      localStorage.setItem("lastPassport", JSON.stringify(res.data));
      localStorage.setItem("lastBatteryId", batteryId);
    } catch (err) {
      setError("Passport not found");
      setPassport(null);
      localStorage.removeItem("lastPassport");
      localStorage.removeItem("lastBatteryId");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <h3>Battery Passport</h3>
      <Form className="d-flex mb-3">
        <Form.Control
          type="text"
          placeholder="Enter Battery ID"
          value={batteryId}
          onChange={(e) => setBatteryId(e.target.value)}
        />
        <Button className="ms-2" onClick={fetchPassport}>
          Fetch
        </Button>
      </Form>

      {loading && <Spinner animation="border" />}
      {error && <Alert variant="danger">{error}</Alert>}

      {passport && (
        <Card>
          <Card.Body>
            <Card.Title>Battery ID: {passport.batteryId}</Card.Title>
            <Card.Text>
              <b>Manufacturer:</b> {passport.manufacturer}
            </Card.Text>
            <Card.Text>
              <b>Model:</b> {passport.model}
            </Card.Text>
            <Card.Text>
              <b>Installation Date:</b>{" "}
              {new Date(passport.installationDate).toDateString()}
            </Card.Text>
            <Card.Text>
              <b>Health Status:</b> {passport.healthStatus}
            </Card.Text>
            <Card.Text>
              <b>Charge Cycles:</b> {passport.cycles}
            </Card.Text>
            <Card.Text>
              <b>Predicted Lifespan:</b> {passport.predictedLifespan}
            </Card.Text>
            <Card.Text>
              <b>Warranty Info:</b> {passport.warrantyInfo}
            </Card.Text>
          </Card.Body>
        </Card>
      )}
    </div>
  );
}

export default Passport;
