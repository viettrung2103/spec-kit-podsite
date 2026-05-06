import { ReactNode } from "react";
import Navigation from "./Navigation";

interface LayoutProps {
  children: ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="app-shell">
      <Navigation />
      <main className="page-content">{children}</main>
      <footer className="site-footer">
        <p>© 2026 Podsite. A static podcast experience.</p>
      </footer>
    </div>
  );
}
