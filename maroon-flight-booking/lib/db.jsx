import fs from "fs";
import path from "path";

const dataDir = path.join(process.cwd(), "data");
const flightsPath = path.join(dataDir, "flights.json");
const bookingsPath = path.join(dataDir, "bookings.json");

function ensureFiles() {
  if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });
  if (!fs.existsSync(flightsPath)) fs.writeFileSync(flightsPath, JSON.stringify([], null, 2));
  if (!fs.existsSync(bookingsPath)) fs.writeFileSync(bookingsPath, JSON.stringify([], null, 2));
}

export function readFlights() {
  ensureFiles();
  const content = fs.readFileSync(flightsPath, "utf-8");
  return JSON.parse(content);
}

export function writeFlights(flights) {
  ensureFiles();
  fs.writeFileSync(flightsPath, JSON.stringify(flights, null, 2));
}

export function readBookings() {
  ensureFiles();
  const content = fs.readFileSync(bookingsPath, "utf-8");
  return JSON.parse(content);
}

export function writeBookings(bookings) {
  ensureFiles();
  fs.writeFileSync(bookingsPath, JSON.stringify(bookings, null, 2));
}
