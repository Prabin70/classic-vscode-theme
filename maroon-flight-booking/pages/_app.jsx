import "@/styles/globals.css";
import Layout from "@/components/Layout.jsx";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export default function App({ Component, pageProps }) {
  return (
    <Layout className={inter.variable}>
      <Component {...pageProps} />
    </Layout>
  );
}
