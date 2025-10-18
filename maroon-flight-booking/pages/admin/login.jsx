import { useRouter } from "next/router";
import { useState } from "react";
import Button from "@/components/ui/Button.jsx";
import Input from "@/components/ui/Input.jsx";

export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function onSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const payload = Object.fromEntries(form.entries());
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (res.ok) {
      localStorage.setItem("admin_authed", "1");
      router.push("/admin");
    } else {
      setError("Invalid credentials");
    }
  }

  return (
    <div className="container-responsive py-16 max-w-md">
      <h1 className="text-2xl font-bold">Admin login</h1>
      <form onSubmit={onSubmit} className="grid gap-3 mt-6">
        <Input name="username" placeholder="Username" required />
        <Input name="password" placeholder="Password" type="password" required />
        {error && <div className="text-sm text-red-600">{error}</div>}
        <Button type="submit">Login</Button>
      </form>
    </div>
  );
}
