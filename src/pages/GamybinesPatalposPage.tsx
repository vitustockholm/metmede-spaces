import { Link } from "react-router-dom";
import { ArrowRight, Zap, Ruler, TrendingUp, Wrench, MapPin, Phone, Mail, Building2 } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import susisiekimasImg from "@/assets/susisiekimas.jpg";
import metmede3Img from "@/assets/metmede3.jpg";
import teritorijaImg from "@/assets/teritorija.jpg";
import heroImg from "@/assets/hero.jpg";
import gamybinesHero from "@/assets/gamybines-hero.jpg";

const features = [
  {
    icon: Zap,
    title: "Elektros pajėgumai",
    desc: "Nuosavos transformatorinės teritorijoje užtikrina reikiamą galią gamybos procesams",
  },
  {
    icon: Ruler,
    title: "18 000+ kv.m patalpų",
    desc: "Įvairaus dydžio gamybinės, sandėliavimo ir administracinės patalpos nuomai",
  },
  {
    icon: TrendingUp,
    title: "Plėtros galimybės",
    desc: "Galimybė statyti naujus pastatus ir plėsti gamybines bei sandėliavimo patalpas",
  },
  {
    icon: Wrench,
    title: "Infrastruktūra",
    desc: "Inžineriniai tinklai pritaikyti gamybininkų ir pramonės poreikiams",
  },
];

const highlights = [
  {
    img: teritorijaImg,
    title: "5 ha teritorija",
    desc: "Valdoma teritorija apima virš 5 hektarų žemės su daugiau nei 18 000 kv.m pastatų",
  },
  {
    img: susisiekimasImg,
    title: "Patogus susisiekimas",
    desc: "Šalia Minsko ir Lydos autostrados. 15 km nuo Vilniaus centro. Patogus išvažiavimas į visus aplinkelius",
  },
  {
    img: metmede3Img,
    title: "Renovuotos patalpos",
    desc: "Modernizuotos gamybinės erdvės su visa reikiama infrastruktūra verslui",
  },
];

const GamybinesPatalposPage = () => {
  return (
    <Layout>
      <SEOHead
        title="Gamybinių patalpų nuoma Vilniuje | Sandėliavimo patalpos nuomai – Metmedė"
        description="Renovuotos gamybinės ir sandėliavimo patalpos nuomai Vilniaus rajone, Skaidiškėse. Dideli elektros pajėgumai, 5 ha teritorija, 18 000 kv.m. Nuo 1997 m. Metmedė."
        canonical="https://metmede.lt/gamybiniu-patalpu-nuoma"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Gamybinių patalpų nuoma Vilniuje",
          description: "Renovuotos gamybinės ir sandėliavimo patalpos nuomai Vilniaus rajone su dideliais elektros pajėgumais ir patogiu susisiekimu",
          brand: { "@type": "Brand", name: "Metmedė" },
          offers: {
            "@type": "Offer",
            availability: "https://schema.org/InStock",
            areaServed: { "@type": "City", name: "Vilnius" },
          },
        }}
      />

      {/* Hero with full-width image slider style */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center overflow-hidden">
        <img
          src={gamybinesHero}
          alt="Gamybinių patalpų nuoma Vilniuje – sandėliavimo ir pramonės patalpos Skaidiškėse"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        
        {/* Red accent line like mototoja */}
        <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-primary" />
        
        <div className="container relative z-10">
          <div className="max-w-2xl animate-fade-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-tight uppercase mb-4">
              Gamybinių patalpų <br />nuoma Vilniuje
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-lg font-body">
              Renovuotos gamybinės ir sandėliavimo patalpos su dideliais elektros pajėgumais, 
              plačia teritorija ir patogia prieiga prie autostradų.
            </p>
            <Link
              to="/kontaktai"
              className="inline-flex items-center gap-2 bg-primary px-8 py-4 text-sm font-medium tracking-wide uppercase text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Sužinoti daugiau
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-primary py-6">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "27+", label: "Metų patirtis" },
              { value: "5 ha", label: "Teritorija" },
              { value: "18 000", label: "kv.m patalpų" },
              { value: "15 km", label: "Nuo Vilniaus centro" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl md:text-3xl font-heading font-bold text-primary-foreground">{s.value}</p>
                <p className="text-xs tracking-[0.2em] uppercase text-primary-foreground/70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-3">Privalumai</p>
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-foreground">
              Ieškote vietos, kur jūsų gamyba galėtų augti be ribų?
            </h2>
            <p className="text-muted-foreground mt-4">
              Siūlome nuomai renovuotas gamybines patalpas su dideliais elektros pajėgumais, plačia teritorija
              ir patogia prieiga. Įmonė įsikūrusi Vilniaus rajone, Skaidiškėse, 15 km nuo miesto centro.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {features.map((item) => (
              <div key={item.title} className="text-center p-8 border border-border hover:border-primary/30 transition-colors group">
                <item.icon className="h-8 w-8 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Image highlights grid */}
      <section className="py-0">
        <div className="grid md:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.title} className="group relative h-96 overflow-hidden flex items-end">
              <img
                src={item.img}
                alt={item.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
              <div className="relative p-8 z-10">
                <h3 className="text-xl font-heading font-semibold text-primary-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-primary-foreground/70 max-w-sm">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-primary-foreground mb-4">
            Domina gamybinių patalpų nuoma Vilniuje?
          </h2>
          <p className="text-primary-foreground/70 mb-2">
            Ramūnas Beliackas • Ilgalaikės nuomos klausimais
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-primary-foreground/80 text-sm mb-8">
            <a href="tel:+37067272921" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Phone className="h-4 w-4" /> +370 672 72921
            </a>
            <a href="mailto:ramunas@metmede.lt" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Mail className="h-4 w-4" /> ramunas@metmede.lt
            </a>
          </div>
          <Link
            to="/kontaktai?tema=gamybines"
            className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-8 py-4 text-sm font-medium tracking-wide uppercase hover:bg-primary-foreground/90 transition-colors"
          >
            Užsakyti
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default GamybinesPatalposPage;
