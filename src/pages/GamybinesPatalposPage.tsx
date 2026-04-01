import { Link } from "react-router-dom";
import { ArrowRight, Zap, Ruler, TrendingUp, Wrench } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import susisiekimasImg from "@/assets/susisiekimas.jpg";
import metmede3Img from "@/assets/metmede3.jpg";
import teritorijaImg from "@/assets/teritorija.jpg";

const GamybinesPatalposPage = () => {
  return (
    <Layout>
      <SEOHead
        title="Gamybinių patalpų nuoma Vilniuje | Sandėliavimo patalpos – Metmedė"
        description="Renovuotos gamybinės ir sandėliavimo patalpos nuomai Vilniaus rajone. Dideli elektros pajėgumai, plati teritorija, patogi prieiga prie autostradų. Metmedė."
        canonical="https://metmede.lt/gamybiniu-patalpu-nuoma"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: "Gamybinių patalpų nuoma",
          description: "Renovuotos gamybinės patalpos nuomai Vilniaus rajone su dideliais elektros pajėgumais",
          brand: { "@type": "Brand", name: "Metmedė" },
        }}
      />

      <section className="relative h-[50vh] min-h-[400px] flex items-center overflow-hidden">
        <img src={susisiekimasImg} alt="Gamybinės patalpos nuomai Skaidiškėse" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="container relative z-10">
          <p className="text-sm tracking-[0.3em] uppercase text-primary-foreground/70 mb-3">Nuoma</p>
          <h1 className="text-4xl md:text-5xl font-heading font-semibold text-primary-foreground">
            Gamybinių patalpų nuoma Vilniuje
          </h1>
        </div>
      </section>

      <section className="py-24">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl font-heading font-semibold text-foreground mb-6">
              Ieškote vietos, kur jūsų gamyba galėtų augti be ribų?
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Siūlome nuomai renovuotas gamybines patalpas su dideliais elektros pajėgumais, plačia teritorija
              ir patogia prieiga. Įmonė įsikūrusi verslui patrauklioje vietoje Vilniaus rajone, Skaidiškėse, 15 km nuo miesto centro.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
            {[
              { icon: Zap, title: "Elektros pajėgumai", desc: "Nuosavos transformatorinės teritorijoje užtikrina reikiamą galią" },
              { icon: Ruler, title: "18 000+ kv.m", desc: "Įvairaus dydžio gamybinės, sandėliavimo ir administracinės patalpos" },
              { icon: TrendingUp, title: "Plėtros galimybės", desc: "Galimybė statyti naujus pastatus pagal jūsų poreikius" },
              { icon: Wrench, title: "Infrastruktūra", desc: "Inžineriniai tinklai pritaikyti gamybininkų poreikiams" },
            ].map((item) => (
              <div key={item.title} className="text-center p-6">
                <item.icon className="h-8 w-8 text-primary mx-auto mb-4" />
                <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <img src={metmede3Img} alt="Gamybinės patalpos detalė" className="w-full h-80 object-cover" loading="lazy" />
            <img src={teritorijaImg} alt="Teritorijos vaizdas iš viršaus" className="w-full h-80 object-cover" loading="lazy" />
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary">
        <div className="container text-center">
          <h2 className="text-3xl font-heading font-semibold text-primary-foreground mb-4">
            Domina gamybinių patalpų nuoma?
          </h2>
          <p className="text-primary-foreground/70 mb-8">
            Ramūnas Beliackas • Ilgalaikės nuomos klausimais • +370 672 72921 • ramunas@metmede.lt
          </p>
          <Link
            to="/kontaktai"
            className="inline-flex items-center gap-2 bg-primary-foreground text-primary px-8 py-4 text-sm font-medium tracking-wide uppercase hover:bg-primary-foreground/90 transition-colors"
          >
            Susisiekti
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </Layout>
  );
};

export default GamybinesPatalposPage;
