import { Link } from "react-router-dom";
import { ArrowRight, Wifi, ShieldCheck, Car, Tv, Bath, Home, Phone, Mail, Users, CheckCircle2 } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import apgyvendinimasHero from "@/assets/apgyvendinimas-hero.jpg";
import pletraImg from "@/assets/pletra.jpg";

const amenities = [
  { icon: Wifi, label: "Bevielis internetas" },
  { icon: Tv, label: "Televizoriai visuose kambariuose" },
  { icon: Bath, label: "Dušai" },
  { icon: ShieldCheck, label: "Uždaras, saugomas kiemas" },
  { icon: Car, label: "Nemokamas parkavimas" },
  { icon: Home, label: "Pilnai įrengta virtuvė" },
];

const extras = [
  "Kambariai valomi, keičiama patalynė",
  "Rami, saugi aplinka – vaizdo stebėjimo kameros",
  "Rakinama laiptinė, atskiras įėjimas",
  "Nemokamas parkavimas spec. technikai uždaroje teritorijoje",
  "Šalia autobusų stotelė",
  "5 min. atstumu MAXIMA, IKI, maitinimo įstaiga",
  "Kalbame lietuvių, lenkų ir rusų kalbomis",
  "Išrašome sąskaitą faktūrą",
];

const ApgyvendinimasPage = () => {
  return (
    <Layout>
      <SEOHead
        title="Darbuotojų apgyvendinimas Vilniuje | Butų nuoma brigadoms nuo 10 €/para – Metmedė"
        description="Trumpalaikė patalpų nuoma darbuotojams ir darbininkų brigadoms Vilniaus rajone, Skaidiškėse. Renovuoti 4-5 vietų butai su visais patogumais nuo 10 EUR/para. Iki 80 žmonių grupės. Metmedė."
        canonical="https://metmede.lt/patalpu-nuoma-darbuotojams"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "LodgingBusiness",
          name: "Metmedė – darbuotojų apgyvendinimas Vilniuje",
          description: "Trumpalaikė patalpų nuoma darbuotojams ir brigadoms Vilniaus rajone su visais patogumais",
          address: {
            "@type": "PostalAddress",
            streetAddress: "Rudaminos g. 1A",
            addressLocality: "Skaidiškės",
            postalCode: "LT-13275",
            addressRegion: "Vilniaus r.",
            addressCountry: "LT",
          },
          priceRange: "nuo 10 EUR/para",
          amenityFeature: [
            { "@type": "LocationFeatureSpecification", name: "Wi-Fi", value: true },
            { "@type": "LocationFeatureSpecification", name: "Parking", value: true },
            { "@type": "LocationFeatureSpecification", name: "Security", value: true },
          ],
        }}
      />

      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] flex items-center overflow-hidden">
        <img
          src={apgyvendinimasHero}
          alt="Darbuotojų apgyvendinimas Vilniuje – butų nuoma brigadoms"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/50 to-transparent" />
        <div className="absolute left-0 top-1/4 bottom-1/4 w-1 bg-primary" />

        <div className="container relative z-10">
          <div className="max-w-2xl animate-fade-up">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-primary-foreground leading-tight uppercase mb-4">
              Darbuotojų <br />apgyvendinimas
            </h1>
            <p className="text-lg text-primary-foreground/80 mb-4 max-w-lg">
              Renovuoti butai su visais patogumais brigadoms ir darbuotojams. 
              Iki 80 žmonių grupės. Nuo 10 €/para.
            </p>
            <Link
              to="/kontaktai"
              className="inline-flex items-center gap-2 bg-primary px-8 py-4 text-sm font-medium tracking-wide uppercase text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Užsakyti apgyvendinimą
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-primary py-6">
        <div className="container">
          <div className="grid grid-cols-3 gap-6 text-center">
            {[
              { value: "80+", label: "Apgyvendinimo vietų" },
              { value: "10 €", label: "Kaina nuo / para" },
              { value: "260 m²", label: "Butų plotas" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-2xl md:text-3xl font-heading font-bold text-primary-foreground">{s.value}</p>
                <p className="text-xs tracking-[0.2em] uppercase text-primary-foreground/70">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-3">Apgyvendinimo paslaugos</p>
              <h2 className="text-3xl font-heading font-semibold text-foreground mb-6">
                Kokybiškos patalpos jūsų darbuotojams Vilniaus rajone
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Siūlome apgyvendinimo paslaugas darbuotojams ir darbininkų brigadoms keturviečiuose ir penkiaviečiuose
                  butuose su visais patogumais. Butai pilnai renovuoti, kokybiškai įrengti, rami aplinka užtikrina geras
                  sąlygas poilsiui po darbo dienos.
                </p>
                <p>
                  Apgyvendiname iki 80 žmonių grupes. Visuose kambariuose televizoriai, bevielis internetas,
                  virtuvė su visa reikiama buitine technika bei indais. Patogus susisiekimas – iki Vilniaus centro 12 km,
                  gretimai praeina Minsko ir Lydos pagrindinės autostrados.
                </p>
              </div>

              {/* Amenities grid */}
              <div className="grid grid-cols-2 gap-3 mt-8">
                {amenities.map((a) => (
                  <div key={a.label} className="flex items-center gap-3 p-4 border border-border hover:border-primary/30 transition-colors">
                    <a.icon className="h-5 w-5 text-primary shrink-0" />
                    <span className="text-sm text-foreground">{a.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              {/* Image */}
              <img
                src={pletraImg}
                alt="Apgyvendinimo patalpos Skaidiškėse – renovuoti butai"
                className="w-full h-72 object-cover mb-8"
                loading="lazy"
              />

              {/* Extras checklist */}
              <div className="space-y-3">
                {extras.map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-primary">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl font-heading font-semibold text-primary-foreground mb-4">
            Reikia apgyvendinti darbuotojus Vilniuje?
          </h2>
          <p className="text-primary-foreground/70 mb-2">
            Andrius Lebrikas • Trumpalaikės nuomos klausimais
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-primary-foreground/80 text-sm mb-8">
            <a href="tel:+37061038421" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Phone className="h-4 w-4" /> +370 610 38421
            </a>
            <a href="mailto:andrius@metmede.lt" className="flex items-center gap-2 hover:text-primary-foreground transition-colors">
              <Mail className="h-4 w-4" /> andrius@metmede.lt
            </a>
          </div>
          <Link
            to="/kontaktai?tema=apgyvendinimas"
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

export default ApgyvendinimasPage;
