import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Phone, Mail, Building2, Home } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import logo from "@/assets/logo.png";
import gamybinesHero from "@/assets/gamybines-hero.jpg";
import apgyvendinimasHero from "@/assets/apgyvendinimas-hero.jpg";
import stipriausiBadge from "@/assets/stipriausi.gif";

const Index = () => {
  return (
    <>
      <SEOHead
        title="Patalpų nuoma Vilniuje | Gamybinės patalpos ir darbuotojų apgyvendinimas – Metmedė"
        description="UAB Metmedė – gamybinių, sandėliavimo patalpų nuoma ir darbuotojų apgyvendinimas Vilniuje, Skaidiškėse. Virš 18 000 kv.m, 5 ha teritorija. Nuo 1997 m."
        canonical="https://metmede.lt"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "UAB Metmedė",
          description: "Gamybinių patalpų nuoma ir darbuotojų apgyvendinimas Vilniuje, Skaidiškėse",
          url: "https://metmede.lt",
          telephone: "+37067272921",
          email: "info@metmede.lt",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Rudaminos g. 1A",
            addressLocality: "Skaidiškės",
            postalCode: "LT-13275",
            addressRegion: "Vilniaus r.",
            addressCountry: "LT",
          },
          foundingDate: "1997",
          areaServed: {
            "@type": "City",
            name: "Vilnius",
          },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Patalpų nuoma Vilniuje",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Darbuotojų apgyvendinimas Vilniuje",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Gamybinių patalpų nuoma Vilniuje",
                },
              },
            ],
          },
        }}
      />

      {/* ===== DESKTOP: Full-screen split layout ===== */}
      <div className="hidden lg:flex h-screen w-screen flex-row overflow-hidden">
        {/* LEFT — Apgyvendinimas */}
        <Link
          to="/patalpu-nuoma-darbuotojams"
          className="split-panel group relative flex-1 flex items-end overflow-hidden cursor-pointer"
        >
          <img
            src={apgyvendinimasHero}
            alt="Darbuotojų apgyvendinimas Vilniuje – butų nuoma brigadoms Metmedė"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="eager"
          />
          <div className="absolute inset-0 bg-foreground/40 group-hover:bg-foreground/50 transition-colors duration-500" />
          <div className="relative z-10 w-full p-12">
            <div className="border border-primary-foreground/30 bg-primary-foreground/10 backdrop-blur-sm px-8 py-6 inline-block transition-all duration-500 group-hover:bg-primary-foreground/20">
              <div className="flex items-center gap-3 mb-2">
                <Home className="h-5 w-5 text-primary-foreground/80" />
                <span className="text-xs tracking-[0.2em] uppercase text-primary-foreground/60">Trumpalaikė nuoma</span>
              </div>
              <h2 className="text-2xl font-heading font-semibold text-primary-foreground tracking-wide uppercase flex items-center gap-3">
                Apgyvendinimas
                <ArrowRight className="h-5 w-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </h2>
              <p className="text-sm text-primary-foreground/70 mt-1">Butų nuoma darbuotojams Vilniuje</p>
            </div>
          </div>
        </Link>

        {/* CENTER — Info panel with SEO headings */}
        <div className="w-[360px] xl:w-[420px] bg-card flex flex-col items-center justify-center px-8 text-center relative shrink-0">
          <div className="flex flex-col items-center gap-6">
            <Link to="/">
              <img src={logo} alt="Metmedė logotipas" className="h-20 w-auto" />
            </Link>

            {/* SEO Headings */}
            <div className="space-y-2">
              <h1 className="text-lg font-heading font-semibold text-foreground leading-tight">
                Patalpų nuoma Vilniuje
              </h1>
              <h2 className="text-sm font-heading font-medium text-muted-foreground leading-snug">
                Gamybinės patalpos ir darbuotojų apgyvendinimas
              </h2>
              <h3 className="text-xs text-muted-foreground/70 leading-snug">
                Ilgalaikė ir trumpalaikė nuoma Vilniaus rajone, Skaidiškėse
              </h3>
            </div>

            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground/60">Nuo 1997 metų</p>

            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-center justify-center gap-2">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <span>Rudaminos g. 1A, Skaidiškės, Vilniaus r.</span>
              </div>
              <a href="https://maps.google.com/?q=Rudaminos+g.+1A,+Skaidiškės" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline text-sm font-medium">
                (Kaip atvykti?)
              </a>
            </div>

            <div className="space-y-3 text-sm">
              <div className="space-y-1">
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Apgyvendinimas</p>
                <a href="tel:+37061038421" className="flex items-center justify-center gap-2 text-foreground hover:text-primary transition-colors">
                  <Phone className="h-3.5 w-3.5" />+370 610 38421
                </a>
              </div>
              <div className="space-y-1">
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Gamybinės patalpos</p>
                <a href="tel:+37067272921" className="flex items-center justify-center gap-2 text-foreground hover:text-primary transition-colors">
                  <Phone className="h-3.5 w-3.5" />+370 672 72921
                </a>
              </div>
              <a href="mailto:info@metmede.lt" className="flex items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-3.5 w-3.5" />info@metmede.lt
              </a>
            </div>

            <img src={stipriausiBadge} alt="Stipriausi Lietuvoje 2017-2020 sertifikatas" className="h-16 w-auto opacity-60" loading="lazy" />

            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs tracking-[0.15em] uppercase text-muted-foreground">
              <Link to="/apie-mus" className="hover:text-primary transition-colors">Apie mus</Link>
              <Link to="/naujienos" className="hover:text-primary transition-colors">Naujienos</Link>
              <Link to="/kontaktai" className="hover:text-primary transition-colors">Kontaktai</Link>
            </nav>
          </div>
          <p className="absolute bottom-4 left-0 right-0 text-center text-[10px] text-muted-foreground/50">
            © {new Date().getFullYear()} UAB Metmedė
          </p>
        </div>

        {/* RIGHT — Gamybinės patalpos */}
        <Link
          to="/gamybiniu-patalpu-nuoma"
          className="split-panel group relative flex-1 flex items-end overflow-hidden cursor-pointer"
        >
          <img
            src={gamybinesHero}
            alt="Gamybinių ir sandėliavimo patalpų nuoma Vilniuje – Metmedė"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="eager"
          />
          <div className="absolute inset-0 bg-foreground/40 group-hover:bg-foreground/50 transition-colors duration-500" />
          <div className="relative z-10 w-full p-12 flex justify-end">
            <div className="border border-primary-foreground/30 bg-primary-foreground/10 backdrop-blur-sm px-8 py-6 inline-block transition-all duration-500 group-hover:bg-primary-foreground/20">
              <div className="flex items-center gap-3 mb-2">
                <Building2 className="h-5 w-5 text-primary-foreground/80" />
                <span className="text-xs tracking-[0.2em] uppercase text-primary-foreground/60">Ilgalaikė nuoma</span>
              </div>
              <h2 className="text-2xl font-heading font-semibold text-primary-foreground tracking-wide uppercase flex items-center gap-3">
                Gamybinės patalpos
                <ArrowRight className="h-5 w-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </h2>
              <p className="text-sm text-primary-foreground/70 mt-1">Sandėliavimo ir gamybos erdvės Vilniuje</p>
            </div>
          </div>
        </Link>
      </div>

      {/* ===== MOBILE & TABLET ===== */}
      <div className="flex flex-col lg:hidden min-h-screen w-full overflow-x-hidden">
        {/* Top bar */}
        <div className="bg-card px-4 py-4 md:px-8 md:py-5 flex items-center justify-between border-b border-border">
          <Link to="/">
            <img src={logo} alt="Metmedė logotipas" className="h-9 md:h-12 w-auto" />
          </Link>
          <nav className="flex gap-3 md:gap-6 text-[10px] md:text-xs tracking-[0.12em] md:tracking-[0.15em] uppercase text-muted-foreground">
            <Link to="/apie-mus" className="hover:text-primary transition-colors">Apie mus</Link>
            <Link to="/naujienos" className="hover:text-primary transition-colors">Naujienos</Link>
            <Link to="/kontaktai" className="hover:text-primary transition-colors">Kontaktai</Link>
          </nav>
        </div>

        {/* SEO headings for mobile */}
        <div className="bg-card px-5 py-5 md:px-8 md:py-6 text-center border-b border-border">
          <h1 className="text-base md:text-lg font-heading font-semibold text-foreground leading-tight mb-1">
            Patalpų nuoma Vilniuje
          </h1>
          <h2 className="text-xs md:text-sm font-heading font-medium text-muted-foreground leading-snug mb-1">
            Gamybinės patalpos ir darbuotojų apgyvendinimas
          </h2>
          <p className="text-[10px] tracking-[0.3em] uppercase text-muted-foreground/60">Nuo 1997 metų</p>
        </div>

        {/* Panels — stacked on mobile, side-by-side on tablet */}
        <div className="flex flex-col md:flex-row md:h-[70vh] flex-1">
          {/* Panel 1 — Apgyvendinimas */}
          <Link
            to="/patalpu-nuoma-darbuotojams"
            className="group relative flex items-end overflow-hidden cursor-pointer h-[42vh] md:h-auto md:flex-1"
          >
            <img
              src={apgyvendinimasHero}
              alt="Darbuotojų apgyvendinimas Vilniuje – butų nuoma brigadoms Metmedė"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="eager"
            />
            <div className="absolute inset-0 bg-foreground/45 group-hover:bg-foreground/55 transition-colors duration-500" />
            <div className="relative z-10 w-full p-5 md:p-8">
              <div className="border border-primary-foreground/30 bg-primary-foreground/10 backdrop-blur-sm px-5 py-3.5 md:px-8 md:py-5 inline-block">
                <div className="flex items-center gap-2 mb-1.5">
                  <Home className="h-4 w-4 text-primary-foreground/80" />
                  <span className="text-[9px] md:text-xs tracking-[0.2em] uppercase text-primary-foreground/60">Trumpalaikė nuoma</span>
                </div>
                <h2 className="text-base md:text-xl font-heading font-semibold text-primary-foreground tracking-wide uppercase flex items-center gap-2 md:gap-3">
                  Apgyvendinimas
                  <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
                </h2>
                <p className="text-[11px] md:text-sm text-primary-foreground/70 mt-0.5 md:mt-1">Butų nuoma darbuotojams</p>
              </div>
            </div>
          </Link>

          {/* Panel 2 — Gamybinės patalpos */}
          <Link
            to="/gamybiniu-patalpu-nuoma"
            className="group relative flex items-end overflow-hidden cursor-pointer h-[42vh] md:h-auto md:flex-1"
          >
            <img
              src={gamybinesHero}
              alt="Gamybinių ir sandėliavimo patalpų nuoma Vilniuje – Metmedė"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="eager"
            />
            <div className="absolute inset-0 bg-foreground/45 group-hover:bg-foreground/55 transition-colors duration-500" />
            <div className="relative z-10 w-full p-5 md:p-8">
              <div className="border border-primary-foreground/30 bg-primary-foreground/10 backdrop-blur-sm px-5 py-3.5 md:px-8 md:py-5 inline-block">
                <div className="flex items-center gap-2 mb-1.5">
                  <Building2 className="h-4 w-4 text-primary-foreground/80" />
                  <span className="text-[9px] md:text-xs tracking-[0.2em] uppercase text-primary-foreground/60">Ilgalaikė nuoma</span>
                </div>
                <h2 className="text-base md:text-xl font-heading font-semibold text-primary-foreground tracking-wide uppercase flex items-center gap-2 md:gap-3">
                  Gamybinės patalpos
                  <ArrowRight className="h-4 w-4 md:h-5 md:w-5" />
                </h2>
                <p className="text-[11px] md:text-sm text-primary-foreground/70 mt-0.5 md:mt-1">Sandėliavimo ir gamybos erdvės</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Bottom info */}
        <div className="bg-card px-5 py-6 md:px-8 md:py-8 text-center space-y-4">
          <div className="flex items-center justify-center gap-2 text-xs md:text-sm text-muted-foreground">
            <MapPin className="h-3.5 w-3.5 md:h-4 md:w-4 text-primary shrink-0" />
            <span>Rudaminos g. 1A, Skaidiškės, Vilniaus r.</span>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-center gap-3 md:gap-5 text-xs md:text-sm">
            <a href="tel:+37061038421" className="flex items-center gap-1.5 text-foreground hover:text-primary transition-colors">
              <Phone className="h-3 w-3 md:h-3.5 md:w-3.5" />+370 610 38421
            </a>
            <a href="tel:+37067272921" className="flex items-center gap-1.5 text-foreground hover:text-primary transition-colors">
              <Phone className="h-3 w-3 md:h-3.5 md:w-3.5" />+370 672 72921
            </a>
            <a href="mailto:info@metmede.lt" className="flex items-center gap-1.5 text-muted-foreground hover:text-primary transition-colors">
              <Mail className="h-3 w-3 md:h-3.5 md:w-3.5" />info@metmede.lt
            </a>
          </div>
          <img src={stipriausiBadge} alt="Stipriausi Lietuvoje sertifikatas" className="h-10 md:h-12 w-auto opacity-60 mx-auto" loading="lazy" />
          <p className="text-[10px] text-muted-foreground/50">© {new Date().getFullYear()} UAB Metmedė</p>
        </div>
      </div>
    </>
  );
};

export default Index;
