import { useEffect, useState } from "react";

function useAdminAuth() {
  const [isAuthed, setIsAuthed] = useState(false);
  useEffect(() => {
    setIsAuthed(typeof window !== "undefined" && localStorage.getItem("admin_authed") === "1");
  }, []);
  return { isAuthed };
}

export default function AdminBookings() {
  const { isAuthed } = useAdminAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!isAuthed) return;
    (async () => {
      const res = await fetch("/api/bookings");
      setBookings(await res.json());
    })();
  }, [isAuthed]);

  if (!isAuthed) return <div className="container-responsive py-10">Unauthorized</div>;

  return (
    <div className="container-responsive py-10">
      <h1 className="text-2xl font-bold">Bookings</h1>
      <div className="mt-6 grid gap-2">
        {bookings.map((b) => (
          <div key={b.id} className="surface rounded-2xl p-4">
            <div className="text-sm">
              <div className="font-medium">{b.firstName} {b.lastName}</div>
              <div className="text-muted-foreground">{b.email} · {b.phone}</div>
              <div className="mt-1">{b.from} → {b.to}</div>
              <div className="text-muted-foreground">Ref: {b.id}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
