import { Link } from "react-router-dom";
import { ArrowRight, Wifi, ShieldCheck, Car, Tv, Bath, Home } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import pletraImg from "@/assets/pletra.jpg";

const ApgyvendinimasPage = () => {
  const amenities = [
    { icon: Wifi, label: "Bevielis internetas" },
    { icon: Tv, label: "Televizoriai visuose kambariuose" },
    { icon: Bath, label: "Dušai" },
    { icon: ShieldCheck, label: "Uždaras, saugomas kiemas" },
    { icon: Car, label: "Nemokamas parkavimas" },
    { icon: Home, label: "Pilnai įrengta virtuvė" },
  ];

  return (
    <Layout>
      <SEOHead
        title="Darbuotojų apgyvendinimas Vilniuje | Butų nuoma brigadoms – Metmedė"
        description="Trumpalaikė patalpų nuoma darbuotojams ir brigadoms Vilniaus rajone. Renovuoti 4-5 vietų butai nuo 10 EUR/para. Iki 80 žmonių. Metmedė, Skaidiškės."
        canonical="https://metmede.lt/patalpu-nuoma-darbuotojams"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          name: "Metmedė – darbuotojų apgyvendinimas",
          description: "Trumpalaikė patalpų nuoma darbuotojams ir brigadoms",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Rudaminos g. 1A",
            addressLocality: "Skaidiškės",
            addressCountry: "LT",
          },
          priceRange: "nuo 10 EUR/para",
        }}
      />

      <section className="relative h-[50vh] min-h-[400px] flex items-center overflow-hidden">
        <img src={pletraImg} alt="Apgyvendinimo patalpos Skaidiškėse" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="container relative z-10">
          <p className="text-sm tracking-[0.3em] uppercase text-primary-foreground/70 mb-3">Apgyvendinimas</p>
          <h1 className="text-4xl md:text-5xl font-heading font-semibold text-primary-foreground">
            Patalpos darbuotojų apgyvendinimui
          </h1>
        </div>
      </section>

      <section className="py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-3xl font-heading font-semibold text-foreground mb-6">
                Kokybiškos patalpos jūsų darbuotojams
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Siūlome apgyvendinimo paslaugas darbuotojams ir darbininkų brigadoms keturviečiuose ir penkiaviečiuose
                  butuose su visais patogumais. Butai pilnai renovuoti, kokybiškai įrengti, rami aplinka užtikrina geras
                  sąlygas poilsiui po darbo dienos.
                </p>
                <p>
                  Apgyvendiname iki 80 žmonių grupes. Visuose kambariuose televizoriai, bevielis internetas,
                  virtuvė su visa reikiama buitine technika bei indais.
                </p>
                <p>Kalbame lietuvių, lenkų ir rusų kalbomis. Išrašome sąskaitą faktūrą.</p>
              </div>

              <div className="mt-8 p-6 bg-card border border-border">
                <p className="text-sm tracking-[0.2em] uppercase text-muted-foreground mb-1">Kaina</p>
                <p className="text-3xl font-heading font-semibold text-foreground">
                  10 € <span className="text-lg font-body text-muted-foreground">/ para asmeniui</span>
                </p>
                <p className="text-sm text-muted-foreground mt-2">Plotas: 260 m²</p>
              </div>
            </div>

            <div>
              <h3 className="font-heading text-xl font-semibold text-foreground mb-6">Patogumai</h3>
              <div className="grid grid-cols-2 gap-4 mb-8">
                {amenities.map((a) => (
                  <div key={a.label} className="flex items-center gap-3 p-4 bg-card border border-border">
                    <a.icon className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-sm text-foreground">{a.label}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm text-muted-foreground">
                <p>✓ Kambariai valomi, keičiama patalynė</p>
                <p>✓ Rami, saugi aplinka – vaizdo stebėjimo kameros</p>
                <p>✓ Rakinama laiptinė, atskiras įėjimas</p>
                <p>✓ Nemokamas parkavimas spec. technikai uždaroje teritorijoje</p>
                <p>✓ Šalia autobusų stotelė</p>
                <p>✓ 5 min. atstumu MAXIMA, IKI, maitinimo įstaiga</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-primary">
        <div className="container text-center">
          <h2 className="text-3xl font-heading font-semibold text-primary-foreground mb-4">
            Reikia apgyvendinti darbuotojus?
          </h2>
          <p className="text-primary-foreground/70 mb-8">
            Andrius Lebrikas • Trumpalaikės nuomos klausimais • +370 610 38421 • andrius@metmede.lt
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

export default ApgyvendinimasPage;
