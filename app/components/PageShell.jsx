import Navbar from "./Navbar";
import Footer from "./Footer";

export default function PageShell({ children }) {
  return (
    <div className="min-h-screen bg-milk-50">
      <Navbar />
      <main className="pt-20 sm:pt-24">{children}</main>
      <Footer />
    </div>
  );
}
