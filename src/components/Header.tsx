import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import logo from "@/assets/logo.png";

const navItems = [
  { label: "Pradžia", href: "/" },
  { label: "Apie mus", href: "/apie-mus" },
  { label: "Gamybinės patalpos", href: "/gamybiniu-patalpu-nuoma" },
  { label: "Apgyvendinimas", href: "/patalpu-nuoma-darbuotojams" },
  { label: "Naujienos", href: "/naujienos" },
  { label: "Kontaktai", href: "/kontaktai" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <div className="container flex items-center justify-between h-20">
        <Link to="/" className="flex items-center gap-3">
          <img src={logo} alt="Metmedė logotipas" className="h-12 w-auto" />
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`text-sm font-medium tracking-wide uppercase transition-colors hover:text-primary ${
                location.pathname === item.href ? "text-primary" : "text-muted-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <a
          href="tel:+37067272921"
          className="hidden lg:flex items-center gap-2 text-sm font-medium text-primary"
        >
          <Phone className="h-4 w-4" />
          +370 672 72921
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 text-foreground"
          aria-label="Meniu"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-card border-t border-border animate-fade-in">
          <nav className="container py-6 flex flex-col gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                onClick={() => setOpen(false)}
                className={`text-sm font-medium tracking-wide uppercase py-2 ${
                  location.pathname === item.href ? "text-primary" : "text-muted-foreground"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a href="tel:+37067272921" className="flex items-center gap-2 text-sm font-medium text-primary pt-4 border-t border-border">
              <Phone className="h-4 w-4" />
              +370 672 72921
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
