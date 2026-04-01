import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Building2, Users, Zap } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import heroImg from "@/assets/hero.jpg";
import teritorijaImg from "@/assets/teritorija.jpg";
import susisiekimasImg from "@/assets/susisiekimas.jpg";
import pletraImg from "@/assets/pletra.jpg";
import stipriausiBadge from "@/assets/stipriausi.gif";

const Index = () => {
  return (
    <Layout>
      <SEOHead
        title="Patalpų nuoma Vilniuje | Gamybinės, sandėliavimo ir gyvenamosios patalpos – Metmedė"
        description="UAB Metmedė siūlo gamybinių, administracinių ir gyvenamųjų patalpų nuomą Vilniaus rajone, Skaidiškėse. Virš 18 000 kv.m patalpų, 5 ha teritorija. Nuo 1997 m."
        canonical="https://metmede.lt"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          name: "UAB Metmedė",
          description: "Gamybinių, administracinių ir gyvenamųjų patalpų nuoma Vilniaus rajone",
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
        }}
      />

      {/* Hero */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
        <img
          src={heroImg}
          alt="Metmedė gamybinių patalpų kompleksas Skaidiškėse"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="container relative z-10">
          <div className="max-w-2xl animate-fade-up">
            <p className="text-sm tracking-[0.3em] uppercase text-primary-foreground/70 mb-4 font-body">
              Nuo 1997 metų
            </p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-semibold text-primary-foreground leading-tight mb-6">
              Erdvė jūsų <br />verslui augti
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-8 font-body max-w-lg">
              Gamybinių, sandėliavimo ir gyvenamųjų patalpų nuoma Vilniaus rajone. Virš 18 000 kv.m. patalpų teritorijoje.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/gamybiniu-patalpu-nuoma"
                className="inline-flex items-center gap-2 bg-primary px-8 py-4 text-sm font-medium tracking-wide uppercase text-primary-foreground hover:bg-primary/90 transition-colors"
              >
                Gamybinės patalpos
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/patalpu-nuoma-darbuotojams"
                className="inline-flex items-center gap-2 border border-primary-foreground/40 px-8 py-4 text-sm font-medium tracking-wide uppercase text-primary-foreground hover:bg-primary-foreground/10 transition-colors"
              >
                Apgyvendinimas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-card">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "27+", label: "Metų patirtis", icon: Building2 },
              { value: "5 ha", label: "Teritorija", icon: MapPin },
              { value: "18 000", label: "kv.m patalpų", icon: Zap },
              { value: "80+", label: "Apgyvendinimo vietų", icon: Users },
            ].map((stat) => (
              <div key={stat.label} className="space-y-2">
                <stat.icon className="h-6 w-6 text-primary mx-auto mb-2" />
                <p className="text-3xl md:text-4xl font-heading font-semibold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground tracking-wide uppercase">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24">
        <div className="container">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-3">Mūsų privalumai</p>
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-foreground">
              Viskas verslui vienoje vietoje
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                img: teritorijaImg,
                title: "Teritorija",
                desc: "Valdoma teritorija apima virš 5 hektarų žemės. Pastatų esančių joje plotas – daugiau nei 18 000 kv. metrų.",
                link: "/apie-mus",
              },
              {
                img: susisiekimasImg,
                title: "Susisiekimas",
                desc: "Šalia praeina Minsko ir Lydos autostrados. Patogus išvažiavimas į visus aplinkelius. 15 km nuo Vilniaus centro.",
                link: "/kontaktai",
              },
              {
                img: pletraImg,
                title: "Plėtra",
                desc: "Yra galimybė plėsti gamybinių ir sandėliavimo patalpų skaičių statant naujus pastatus pagal poreikius.",
                link: "/gamybiniu-patalpu-nuoma",
              },
              {
                img: heroImg,
                title: "Infrastruktūra",
                desc: "Teritorijoje yra nuosavos transformatorinės ir kiti gamybininkų poreikius atitinkantys inžineriniai tinklai.",
                link: "/gamybiniu-patalpu-nuoma",
              },
            ].map((item) => (
              <Link
                key={item.title}
                to={item.link}
                className="group relative h-80 overflow-hidden flex items-end"
              >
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
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="container text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-heading font-semibold text-primary-foreground mb-6">
              Ieškote patalpų savo verslui?
            </h2>
            <p className="text-primary-foreground/70 mb-8">
              Susisiekite su mumis ir aptarsime geriausią sprendimą jūsų poreikiams.
            </p>
            <Link
              to="/kontaktai"
              className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-8 py-4 text-sm font-medium tracking-wide uppercase hover:bg-primary-foreground/90 transition-colors"
            >
              Susisiekti
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Badge */}
      <section className="py-16 bg-card">
        <div className="container flex flex-col items-center text-center">
          <img src={stipriausiBadge} alt="Stipriausi Lietuvoje 2017-2020" className="h-24 w-auto mb-4" loading="lazy" />
          <p className="text-sm text-muted-foreground">Patikima ir stabili įmonė nuo 1997 metų</p>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
