import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function Confirmation() {
  const router = useRouter();
  const { id } = router.query;
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    async function load() {
      if (!id) return;
      const res = await fetch(`/api/bookings?id=${id}`);
      const data = await res.json();
      setBooking(Array.isArray(data) ? data[0] : data);
    }
    load();
  }, [id]);

  if (!booking) return <div className="container-responsive py-10">Loading…</div>;

  return (
    <div className="container-responsive py-16 text-center">
      <h1 className="text-3xl font-black">Booking confirmed</h1>
      <p className="text-muted-foreground mt-2">Your reference: {booking.id}</p>
      <div className="mt-6 inline-block text-left">
        <div className="font-semibold">Passenger</div>
        <div className="text-muted-foreground">{booking.firstName} {booking.lastName}</div>
        <div className="mt-4 font-semibold">Itinerary</div>
        <div className="text-muted-foreground">{booking.from} → {booking.to}</div>
      </div>
    </div>
  );
}
