import Button from "@/components/ui/Button.jsx";
import { Card, CardContent, CardHeader } from "@/components/ui/Card.jsx";

export default function FlightCard({ flight, onSelect }) {
  const { id, from, to, departTime, arriveTime, airline, price } = flight;
  return (
    <Card className="overflow-hidden">
      <CardHeader>
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-bold">
              {airline?.slice(0, 2) || "MA"}
            </div>
            <div>
              <div className="font-semibold">{airline || "MaroonAir"}</div>
              <div className="text-xs text-muted-foreground">{id}</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-lg font-semibold">${price}</div>
            <div className="text-xs text-muted-foreground">One way, taxes incl.</div>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-3 items-center">
          <div>
            <div className="text-xs text-muted-foreground">From</div>
            <div className="font-medium">{from}</div>
            <div className="text-xs">Depart {departTime}</div>
          </div>
          <div className="text-center">
            <div className="text-sm">Direct</div>
            <div className="text-xs text-muted-foreground">≈ 2h 30m</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-muted-foreground">To</div>
            <div className="font-medium">{to}</div>
            <div className="text-xs">Arrive {arriveTime}</div>
          </div>
        </div>
        <div className="pt-4 flex justify-end">
          <Button onClick={() => onSelect?.(flight)}>Select</Button>
        </div>
      </CardContent>
    </Card>
  );
}
