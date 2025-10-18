export function Card({ className = "", children }) {
  return (
    <div className={["surface elevated rounded-3xl", className].join(" ")}>{children}</div>
  );
}

export function CardHeader({ className = "", children }) {
  return <div className={["px-5 pt-5", className].join(" ")}>{children}</div>;
}

export function CardContent({ className = "", children }) {
  return <div className={["px-5 pb-5", className].join(" ")}>{children}</div>;
}
