import Link from "next/link";
import "../components.css";

export default function CustomerLayout({ children }) {
  return (
    <>
      <nav
        aria-label="Portal navigation"
        className="container"
        style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", paddingBlock: "0.75rem" }}
      >
        <Link href="/" className="btn btn-secondary btn-sm">Back to home</Link>
        <Link href="/staff" className="btn btn-secondary btn-sm">Staff sign in</Link>
      </nav>
      {children}
    </>
  );
}
