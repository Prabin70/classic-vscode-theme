import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import FlightCard from "@/components/FlightCard.jsx";

export default function Results() {
  const router = useRouter();
  const [flights, setFlights] = useState([]);
  const { from, to, date } = router.query;

  useEffect(() => {
    async function fetchFlights() {
      const qs = new URLSearchParams({ from: from || "", to: to || "", date: date || "" });
      const res = await fetch(`/api/flights?${qs.toString()}`);
      const data = await res.json();
      setFlights(data);
    }
    if (from && to && date) fetchFlights();
  }, [from, to, date]);

  function onSelect(flight) {
    const params = new URLSearchParams({ id: flight.id });
    router.push(`/checkout?${params.toString()}`);
  }

  return (
    <div className="container-responsive py-8">
      <h1 className="text-2xl font-bold">Available flights</h1>
      <p className="text-muted-foreground text-sm mt-1">
        {from} → {to} on {date}
      </p>
      <div className="grid gap-4 mt-6">
        {flights.map((f) => (
          <FlightCard key={f.id} flight={f} onSelect={onSelect} />)
        )}
        {flights.length === 0 && (
          <div className="text-muted-foreground">No flights found.</div>
        )}
      </div>
    </div>
  );
}
