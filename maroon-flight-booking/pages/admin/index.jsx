import { useEffect, useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button.jsx";

function useAdminAuth() {
  const [isAuthed, setIsAuthed] = useState(false);
  useEffect(() => {
    setIsAuthed(typeof window !== "undefined" && localStorage.getItem("admin_authed") === "1");
  }, []);
  return { isAuthed, setIsAuthed };
}

export default function AdminHome() {
  const { isAuthed } = useAdminAuth();
  if (!isAuthed) return (
    <div className="container-responsive py-16 text-center">
      <h1 className="text-2xl font-bold">Admin</h1>
      <p className="text-muted-foreground mt-1">Please log in to continue.</p>
      <div className="mt-6">
        <Link href="/admin/login"><Button>Go to login</Button></Link>
      </div>
    </div>
  );
  return (
    <div className="container-responsive py-10">
      <h1 className="text-2xl font-bold">Admin dashboard</h1>
      <div className="grid sm:grid-cols-2 gap-4 mt-6">
        <Link href="/admin/flights" className="surface rounded-3xl p-6 hover:shadow-md transition-shadow">
          <div className="font-semibold">Flights</div>
          <div className="text-sm text-muted-foreground">Manage flights data</div>
        </Link>
        <Link href="/admin/bookings" className="surface rounded-3xl p-6 hover:shadow-md transition-shadow">
          <div className="font-semibold">Bookings</div>
          <div className="text-sm text-muted-foreground">View all bookings</div>
        </Link>
      </div>
    </div>
  );
}
