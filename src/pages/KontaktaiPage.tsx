import { Mail, Phone, MapPin, Clock } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import vieta from "@/assets/vieta.jpg";

const KontaktaiPage = () => {
  return (
    <Layout>
      <SEOHead
        title="Kontaktai | UAB Metmedė – patalpų nuoma Vilniaus rajone"
        description="Susisiekite su UAB Metmedė dėl gamybinių patalpų ar darbuotojų apgyvendinimo nuomos. Rudaminos g. 1A, Skaidiškės, Vilniaus r. Tel. +370 672 72921."
        canonical="https://metmede.lt/kontaktai"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          mainEntity: {
            "@type": "LocalBusiness",
            name: "UAB Metmedė",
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
          },
        }}
      />

      <section className="relative h-[40vh] min-h-[350px] flex items-center overflow-hidden">
        <img src={vieta} alt="Metmedė vieta Skaidiškėse" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="container relative z-10">
          <p className="text-sm tracking-[0.3em] uppercase text-primary-foreground/70 mb-3">Kontaktai</p>
          <h1 className="text-4xl md:text-5xl font-heading font-semibold text-primary-foreground">
            Susisiekite su mumis
          </h1>
        </div>
      </section>

      <section className="py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-8">Kontaktinė informacija</h2>

              <div className="space-y-8">
                <div className="p-6 bg-card border border-border">
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-1">Ramūnas Beliackas</h3>
                  <p className="text-sm text-muted-foreground mb-3">Direktorius • Ilgalaikės nuomos klausimais</p>
                  <div className="space-y-2 text-sm">
                    <a href="tel:+37067272921" className="flex items-center gap-2 text-primary hover:underline">
                      <Phone className="h-4 w-4" /> +370 672 72921
                    </a>
                    <a href="mailto:ramunas@metmede.lt" className="flex items-center gap-2 text-primary hover:underline">
                      <Mail className="h-4 w-4" /> ramunas@metmede.lt
                    </a>
                  </div>
                </div>

                <div className="p-6 bg-card border border-border">
                  <h3 className="font-heading text-lg font-semibold text-foreground mb-1">Andrius Lebrikas</h3>
                  <p className="text-sm text-muted-foreground mb-3">Trumpalaikės nuomos klausimais</p>
                  <div className="space-y-2 text-sm">
                    <a href="tel:+37061038421" className="flex items-center gap-2 text-primary hover:underline">
                      <Phone className="h-4 w-4" /> +370 610 38421
                    </a>
                    <a href="mailto:andrius@metmede.lt" className="flex items-center gap-2 text-primary hover:underline">
                      <Mail className="h-4 w-4" /> andrius@metmede.lt
                    </a>
                  </div>
                </div>

                <div className="space-y-3 text-sm text-muted-foreground">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>Rudaminos g. 1A, Skaidiškės, LT-13275 Vilniaus r.</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>info@metmede.lt</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                    <span>I–V: 8:00–17:00</span>
                  </div>
                </div>

                <div className="text-sm text-muted-foreground">
                  <p className="font-medium text-foreground mb-1">Rekvizitai</p>
                  <p>UAB Metmedė</p>
                  <p>Į.k. 123412715</p>
                  <p>PVM kodas: LT234127113</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-8">Kaip mus rasti</h2>
              <div className="w-full h-[500px] bg-muted">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2310.0!2d25.33!3d54.61!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sRudaminos+g.+1A%2C+Skaidi%C5%A1k%C4%97s!5e0!3m2!1slt!2slt!4v1"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Metmedė vieta žemėlapyje"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default KontaktaiPage;
