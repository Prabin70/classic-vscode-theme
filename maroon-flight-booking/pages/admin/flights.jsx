import { useEffect, useState } from "react";
import Button from "@/components/ui/Button.jsx";
import Input from "@/components/ui/Input.jsx";

function useAdminAuth() {
  const [isAuthed, setIsAuthed] = useState(false);
  useEffect(() => {
    setIsAuthed(typeof window !== "undefined" && localStorage.getItem("admin_authed") === "1");
  }, []);
  return { isAuthed };
}

export default function AdminFlights() {
  const { isAuthed } = useAdminAuth();
  const [flights, setFlights] = useState([]);
  const [form, setForm] = useState({ airline: "MaroonAir", from: "NYC", to: "LAX", departTime: "08:00", arriveTime: "11:00", price: 199 });

  useEffect(() => {
    if (!isAuthed) return;
    (async () => {
      const res = await fetch("/api/flights");
      setFlights(await res.json());
    })();
  }, [isAuthed]);

  if (!isAuthed) return <div className="container-responsive py-10">Unauthorized</div>;

  async function addFlight(e) {
    e.preventDefault();
    const res = await fetch("/api/flights", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const created = await res.json();
    setFlights((prev) => [created, ...prev]);
  }

  async function removeFlight(id) {
    await fetch(`/api/flights?id=${id}`, { method: "DELETE" });
    setFlights((prev) => prev.filter((f) => f.id !== id));
  }

  return (
    <div className="container-responsive py-10">
      <h1 className="text-2xl font-bold">Flights</h1>

      <form onSubmit={addFlight} className="grid md:grid-cols-6 gap-2 mt-6">
        <Input value={form.airline} onChange={(e) => setForm({ ...form, airline: e.target.value })} placeholder="Airline" />
        <Input value={form.from} onChange={(e) => setForm({ ...form, from: e.target.value })} placeholder="From" />
        <Input value={form.to} onChange={(e) => setForm({ ...form, to: e.target.value })} placeholder="To" />
        <Input value={form.departTime} onChange={(e) => setForm({ ...form, departTime: e.target.value })} placeholder="Depart" />
        <Input value={form.arriveTime} onChange={(e) => setForm({ ...form, arriveTime: e.target.value })} placeholder="Arrive" />
        <Input type="number" value={form.price} onChange={(e) => setForm({ ...form, price: Number(e.target.value) })} placeholder="Price" />
        <div className="md:col-span-6"><Button type="submit">Add flight</Button></div>
      </form>

      <div className="mt-6 grid gap-2">
        {flights.map((f) => (
          <div key={f.id} className="surface rounded-2xl p-4 flex items-center justify-between">
            <div className="text-sm">
              <div className="font-medium">{f.airline}</div>
              <div className="text-muted-foreground">{f.from} → {f.to} · {f.departTime} - {f.arriveTime}</div>
            </div>
            <div className="flex items-center gap-3">
              <div className="font-semibold">${f.price}</div>
              <Button variant="outline" onClick={() => removeFlight(f.id)}>Delete</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
