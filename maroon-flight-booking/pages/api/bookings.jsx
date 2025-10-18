import { readBookings, writeBookings, readFlights } from "@/lib/db.jsx";

export default function handler(req, res) {
  if (req.method === "GET") {
    const { id } = req.query || {};
    const bookings = readBookings();
    if (id) {
      const one = bookings.find((b) => String(b.id) === String(id));
      return res.status(200).json(one || null);
    }
    return res.status(200).json(bookings);
  }

  if (req.method === "POST") {
    const payload = req.body || {};
    const flights = readFlights();
    const flight = flights.find((f) => String(f.id) === String(payload.flightId));
    if (!flight) return res.status(400).json({ error: "Invalid flight" });

    const booking = {
      id: payload.id || `${Date.now()}`,
      flightId: flight.id,
      from: flight.from,
      to: flight.to,
      firstName: payload.firstName,
      lastName: payload.lastName,
      email: payload.email,
      phone: payload.phone,
      price: flight.price,
      createdAt: new Date().toISOString(),
    };

    const bookings = readBookings();
    bookings.unshift(booking);
    writeBookings(bookings);

    return res.status(201).json(booking);
  }

  return res.status(405).end();
}
