import { readFlights, writeFlights } from "@/lib/db.jsx";

function matchesQuery(f, { from, to, date }) {
  if (from && f.from !== from) return false;
  if (to && f.to !== to) return false;
  // Date is not used for basic matching in this demo
  return true;
}

export default function handler(req, res) {
  if (req.method === "GET") {
    const { id, from, to, date } = req.query || {};
    const flights = readFlights();
    if (id) {
      const one = flights.find((f) => String(f.id) === String(id));
      return res.status(200).json(one || null);
    }
    const filtered = flights.filter((f) => matchesQuery(f, { from, to, date }));
    return res.status(200).json(filtered);
  }

  if (req.method === "POST") {
    const flights = readFlights();
    const payload = req.body || {};
    const id = payload.id || `${Date.now()}`;
    const newFlight = {
      id,
      airline: payload.airline || "MaroonAir",
      from: payload.from || "NYC",
      to: payload.to || "LAX",
      departTime: payload.departTime || "08:00",
      arriveTime: payload.arriveTime || "11:00",
      price: Number(payload.price || 199),
      date: payload.date || new Date().toISOString().slice(0, 10),
    };
    flights.unshift(newFlight);
    writeFlights(flights);
    return res.status(201).json(newFlight);
  }

  if (req.method === "DELETE") {
    const { id } = req.query || {};
    if (!id) return res.status(400).json({ error: "id required" });
    const flights = readFlights();
    const next = flights.filter((f) => String(f.id) !== String(id));
    writeFlights(next);
    return res.status(204).end();
  }

  return res.status(405).end();
}
