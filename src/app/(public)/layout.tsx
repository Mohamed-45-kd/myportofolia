import { Header } from "@/components/pf/Header";
import { Footer } from "@/components/pf/Footer";

/**
 * Chrome for the public site: one scrolling page plus the blog. The admin
 * dashboard sits outside this group and brings its own shell.
 */
export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="pf">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
    </div>
  );
}
