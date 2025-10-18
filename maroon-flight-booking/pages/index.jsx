import { useRouter } from "next/router";
import Input from "@/components/ui/Input.jsx";
import Select from "@/components/ui/Select.jsx";
import Button from "@/components/ui/Button.jsx";
import { Card, CardContent, CardHeader } from "@/components/ui/Card.jsx";

export default function Home() {
  const router = useRouter();

  function onSearchSubmit(e) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const params = new URLSearchParams();
    ["from", "to", "date"].forEach((k) => {
      const v = form.get(k);
      if (v) params.set(k, v);
    });
    router.push(`/results?${params.toString()}`);
  }

  return (
    <div className="container-responsive py-10 sm:py-16">
      <div className="max-w-3xl mx-auto text-center">
        <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
          Book your next flight with <span className="text-primary">MaroonAir</span>
        </h1>
        <p className="mt-4 text-muted-foreground">
          Smooth, modern experience with clear pricing and simple checkout.
        </p>
      </div>

      <Card className="max-w-4xl mx-auto mt-10">
        <CardHeader>
          <h2 className="text-lg font-semibold">Search flights</h2>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSearchSubmit} className="grid sm:grid-cols-4 gap-3">
            <Select name="from" required defaultValue="NYC">
              <option value="NYC">New York (NYC)</option>
              <option value="LAX">Los Angeles (LAX)</option>
              <option value="SFO">San Francisco (SFO)</option>
              <option value="ORD">Chicago (ORD)</option>
            </Select>
            <Select name="to" required defaultValue="LAX">
              <option value="LAX">Los Angeles (LAX)</option>
              <option value="SFO">San Francisco (SFO)</option>
              <option value="NYC">New York (NYC)</option>
              <option value="ORD">Chicago (ORD)</option>
            </Select>
            <Input name="date" type="date" required />
            <Button type="submit" className="w-full" variant="primary">
              Search
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
