import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Phone, Mail } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import logo from "@/assets/logo.png";
import gamybinesHero from "@/assets/gamybines-hero.jpg";
import apgyvendinimasHero from "@/assets/apgyvendinimas-hero.jpg";
import stipriausiBadge from "@/assets/stipriausi.gif";

const Index = () => {
  return (
    <>
      <SEOHead
        title="Patalpų nuoma Vilniuje | Gamybinės, sandėliavimo ir gyvenamosios patalpos – Metmedė"
        description="UAB Metmedė siūlo gamybinių, administracinių ir gyvenamųjų patalpų nuomą Vilniaus rajone, Skaidiškėse. Virš 18 000 kv.m patalpų, 5 ha teritorija. Nuo 1997 m."
        canonical="https://metmede.lt"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "UAB Metmedė",
          description: "Gamybinių, administracinių ir gyvenamųjų patalpų nuoma Vilniaus rajone, Skaidiškėse",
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
            name: "Patalpų nuoma",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Gamybinių patalpų nuoma",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Darbuotojų apgyvendinimas",
                },
              },
            ],
          },
        }}
      />

      {/* Full-screen split layout — no header */}
      <div className="h-screen w-screen flex flex-col lg:flex-row overflow-hidden">
        {/* LEFT — Gamybinės patalpos */}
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

          {/* Bottom overlay content */}
          <div className="relative z-10 w-full p-8 lg:p-12">
            <div className="border border-primary-foreground/30 bg-primary-foreground/10 backdrop-blur-sm px-8 py-6 inline-block transition-all duration-500 group-hover:bg-primary-foreground/20">
              <h2 className="text-xl lg:text-2xl font-heading font-semibold text-primary-foreground tracking-wide uppercase flex items-center gap-3">
                Gamybinės patalpos
                <ArrowRight className="h-5 w-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </h2>
              <p className="text-sm text-primary-foreground/70 mt-1">Ilgalaikė nuoma verslui</p>
            </div>
          </div>
        </Link>

        {/* CENTER — Info panel */}
        <div className="lg:w-[360px] xl:w-[420px] bg-card flex flex-col items-center justify-center px-8 py-10 lg:py-0 text-center relative order-first lg:order-none shrink-0">
          <div className="flex flex-col items-center gap-8">
            {/* Logo */}
            <Link to="/">
              <img src={logo} alt="Metmedė logotipas" className="h-16 lg:h-20 w-auto" />
            </Link>

            {/* Tagline */}
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground">
              Nuo 1997 metų
            </p>

            {/* Address */}
            <div className="space-y-4 text-sm text-muted-foreground">
              <div className="flex items-center justify-center gap-2">
                <MapPin className="h-4 w-4 text-primary shrink-0" />
                <span>Rudaminos g. 1A, Skaidiškės, Vilniaus r.</span>
              </div>

              <a
                href="https://maps.google.com/?q=Rudaminos+g.+1A,+Skaidiškės"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline text-sm font-medium"
              >
                (Kaip atvykti?)
              </a>
            </div>

            {/* Contacts */}
            <div className="space-y-3 text-sm">
              <div className="space-y-1">
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Gamybinės patalpos</p>
                <a href="tel:+37067272921" className="flex items-center justify-center gap-2 text-foreground hover:text-primary transition-colors">
                  <Phone className="h-3.5 w-3.5" />
                  +370 672 72921
                </a>
              </div>
              <div className="space-y-1">
                <p className="text-xs tracking-[0.2em] uppercase text-muted-foreground">Apgyvendinimas</p>
                <a href="tel:+37061038421" className="flex items-center justify-center gap-2 text-foreground hover:text-primary transition-colors">
                  <Phone className="h-3.5 w-3.5" />
                  +370 610 38421
                </a>
              </div>
              <a href="mailto:info@metmede.lt" className="flex items-center justify-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-3.5 w-3.5" />
                info@metmede.lt
              </a>
            </div>

            {/* Badge */}
            <img
              src={stipriausiBadge}
              alt="Stipriausi Lietuvoje 2017-2020 sertifikatas"
              className="h-16 w-auto opacity-60"
              loading="lazy"
            />

            {/* Nav links */}
            <nav className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs tracking-[0.15em] uppercase text-muted-foreground">
              <Link to="/apie-mus" className="hover:text-primary transition-colors">Apie mus</Link>
              <Link to="/naujienos" className="hover:text-primary transition-colors">Naujienos</Link>
              <Link to="/kontaktai" className="hover:text-primary transition-colors">Kontaktai</Link>
            </nav>
          </div>

          {/* Bottom copyright */}
          <p className="absolute bottom-4 left-0 right-0 text-center text-[10px] text-muted-foreground/50">
            © {new Date().getFullYear()} UAB Metmedė
          </p>
        </div>

        {/* RIGHT — Apgyvendinimas */}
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

          <div className="relative z-10 w-full p-8 lg:p-12 flex justify-end">
            <div className="border border-primary-foreground/30 bg-primary-foreground/10 backdrop-blur-sm px-8 py-6 inline-block transition-all duration-500 group-hover:bg-primary-foreground/20">
              <h2 className="text-xl lg:text-2xl font-heading font-semibold text-primary-foreground tracking-wide uppercase flex items-center gap-3">
                Apgyvendinimas
                <ArrowRight className="h-5 w-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
              </h2>
              <p className="text-sm text-primary-foreground/70 mt-1">Trumpalaikė nuoma darbuotojams</p>
            </div>
          </div>
        </Link>
      </div>
    </>
  );
};

export default Index;
