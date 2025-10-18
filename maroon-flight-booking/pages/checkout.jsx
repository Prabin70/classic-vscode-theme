import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import Button from "@/components/ui/Button.jsx";
import Input from "@/components/ui/Input.jsx";
import { Card, CardContent, CardHeader } from "@/components/ui/Card.jsx";

export default function Checkout() {
  const router = useRouter();
  const { id } = router.query;
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      if (!id) return;
      const res = await fetch(`/api/flights?id=${id}`);
      const data = await res.json();
      setFlight(Array.isArray(data) ? data[0] : data);
      setLoading(false);
    }
    load();
  }, [id]);

  async function onSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    payload.flightId = id;

    const res = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const booking = await res.json();
    router.push(`/confirmation?id=${booking.id}`);
  }

  if (loading) return <div className="container-responsive py-10">Loading…</div>;

  return (
    <div className="container-responsive py-8 grid gap-6 md:grid-cols-3">
      <div className="md:col-span-2">
        <Card>
          <CardHeader>
            <h1 className="text-xl font-semibold">Passenger details</h1>
          </CardHeader>
          <CardContent>
            <form onSubmit={onSubmit} className="grid gap-3">
              <div className="grid sm:grid-cols-2 gap-3">
                <Input name="firstName" placeholder="First name" required />
                <Input name="lastName" placeholder="Last name" required />
              </div>
              <Input name="email" type="email" placeholder="Email" required />
              <Input name="phone" type="tel" placeholder="Phone" required />
              <Button type="submit" className="w-full">Pay and book</Button>
            </form>
          </CardContent>
        </Card>
      </div>
      <aside>
        <Card>
          <CardHeader>
            <h2 className="font-medium">Your flight</h2>
          </CardHeader>
          <CardContent>
            {flight ? (
              <div className="text-sm">
                <div className="font-semibold">{flight.airline}</div>
                <div className="mt-1">{flight.from} → {flight.to}</div>
                <div className="text-muted-foreground">Depart {flight.departTime} · Arrive {flight.arriveTime}</div>
                <div className="mt-3 text-lg font-semibold">${flight.price}</div>
              </div>
            ) : (
              <div>Flight not found</div>
            )}
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}
