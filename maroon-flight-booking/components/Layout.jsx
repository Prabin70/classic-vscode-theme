import Navbar from "@/components/Navbar.jsx";
import Footer from "@/components/Footer.jsx";

export default function Layout({ children, className = "" }) {
  return (
    <div className={[
      "min-h-screen grid grid-rows-[auto_1fr_auto] bg-background text-foreground",
      className,
    ].join(" ")}
    >
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
