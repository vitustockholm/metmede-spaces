import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import teritorijaImg from "@/assets/teritorija.jpg";
import vieta from "@/assets/vieta.jpg";
import stipriausi from "@/assets/stipriausi.gif";

const ApieMusPage = () => {
  return (
    <Layout>
      <SEOHead
        title="Apie UAB Metmedė | Patalpų nuoma nuo 1997 m. Vilniaus rajone"
        description="UAB Metmedė – patikima patalpų nuomos įmonė nuo 1997 metų. Virš 5 ha teritorija, 18 000 kv.m patalpų Skaidiškėse, Vilniaus rajone."
        canonical="https://metmede.lt/apie-mus"
      />

      <section className="relative h-[50vh] min-h-[400px] flex items-center overflow-hidden">
        <img src={vieta} alt="Metmedė teritorija iš oro" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="container relative z-10">
          <p className="text-sm tracking-[0.3em] uppercase text-primary-foreground/70 mb-3">Apie mus</p>
          <h1 className="text-4xl md:text-5xl font-heading font-semibold text-primary-foreground">
            UAB Metmedė – patirtis nuo 1997 m.
          </h1>
        </div>
      </section>

      <section className="py-24">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-heading font-semibold text-foreground mb-6">
                Patikimas partneris verslui
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  UAB Metmedė nuo 1997 metų užsiima gamybinių, administracinių ir gyvenamųjų patalpų nuoma.
                  Įmonė įsikūrusi verslui patrauklioje vietoje Vilniaus rajone, Skaidiškėse, vos 15 km nuo miesto centro.
                </p>
                <p>
                  Valdoma teritorija apima virš 5 hektarų žemės. Pastatų esančių joje plotas – daugiau nei 18 000 kv. metrų.
                  Šalia praeina Minsko ir Lydos autostrados, užtikrinančios patogų susisiekimą.
                </p>
                <p>
                  Teritorijoje yra nuosavos transformatorinės, kurios suteikia galimybę užtikrinti reikiamus elektros pajėgumus.
                  Taip pat yra kiti gamybininkų poreikius atitinkantys inžineriniai tinklai.
                </p>
              </div>
            </div>
            <div className="relative">
              <img src={teritorijaImg} alt="Metmedė teritorija Skaidiškėse" className="w-full h-[400px] object-cover" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-card">
        <div className="container flex flex-col items-center text-center">
          <img src={stipriausi} alt="Stipriausi Lietuvoje 2017-2020" className="h-28 w-auto mb-6" loading="lazy" />
          <h3 className="text-xl font-heading font-semibold text-foreground mb-2">Stipriausi Lietuvoje</h3>
          <p className="text-muted-foreground max-w-md">
            UAB Metmedė yra apdovanota „Stipriausi Lietuvoje" sertifikatu 2017–2020 metais, patvirtinančiu įmonės finansinį stabilumą ir patikimumą.
          </p>
        </div>
      </section>
    </Layout>
  );
};

export default ApieMusPage;
