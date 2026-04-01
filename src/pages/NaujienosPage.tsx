import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import metmede3Img from "@/assets/metmede3.jpg";
import teritorijaImg from "@/assets/teritorija.jpg";
import susisiekimasImg from "@/assets/susisiekimas.jpg";

const blogPosts = [
  {
    slug: "gamybiniu-patalpu-nuoma-vilniaus-rajone-ka-svarbu-zinoti",
    title: "Gamybinių patalpų nuoma Vilniaus rajone – ką svarbu žinoti?",
    excerpt: "Renkantis gamybines patalpas nuomai, svarbu atsižvelgti į elektros pajėgumus, susisiekimą ir plėtros galimybes. Sužinokite, kodėl Skaidiškės yra puiki vieta jūsų verslui.",
    date: "2025-03-15",
    img: susisiekimasImg,
    content: `
      <h2>Kodėl verta rinktis gamybines patalpas Vilniaus rajone?</h2>
      <p>Gamybinių patalpų nuoma Vilniaus rajone – tai puikus sprendimas įmonėms, kurios ieško erdvių gamybai, sandėliavimui ar administracijai. Vilniaus rajonas siūlo patrauklias kainas, gerą susisiekimą ir plėtros galimybes.</p>
      <h3>Elektros pajėgumai – vienas svarbiausių kriterijų</h3>
      <p>Gamybinėms įmonėms elektros pajėgumai yra kritinis faktorius. UAB Metmedė teritorijoje esančios nuosavos transformatorinės užtikrina reikiamus elektros pajėgumus bet kokio tipo gamybai.</p>
      <h3>Susisiekimas ir logistika</h3>
      <p>Skaidiškės yra strategiškai patogioje vietoje – vos 15 km nuo Vilniaus centro, šalia Minsko ir Lydos autostradų. Tai užtikrina patogų darbuotojų atvykimą ir prekių pristatymą.</p>
      <h3>Plėtros galimybės</h3>
      <p>Virš 5 hektarų teritorijoje yra galimybė statyti naujus pastatus ir plėsti gamybines bei sandėliavimo patalpas pagal augančius poreikius.</p>
    `,
  },
  {
    slug: "darbuotoju-apgyvendinimas-vilniuje-trumpalaike-nuoma",
    title: "Darbuotojų apgyvendinimas Vilniuje – trumpalaikė nuoma brigadoms",
    excerpt: "Ieškote kur apgyvendinti darbuotojus ar brigadas? Metmedė siūlo pilnai renovuotus butus su visais patogumais nuo 10 EUR/para.",
    date: "2025-02-20",
    img: teritorijaImg,
    content: `
      <h2>Trumpalaikė patalpų nuoma darbuotojams Vilniaus rajone</h2>
      <p>Darbuotojų apgyvendinimas yra dažnas iššūkis statybų, gamybos ir kitų sektorių įmonėms. UAB Metmedė siūlo kokybiškus, pilnai renovuotus butus darbuotojų ir brigadų apgyvendinimui.</p>
      <h3>Ką gausite?</h3>
      <p>Keturviečiai ir penkiaviečiai butai su visais patogumais: dušai, virtuvė su buitine technika, televizoriai, bevielis internetas. Kambariai tvarkomi, keičiama patalynė.</p>
      <h3>Saugumas ir patogumai</h3>
      <p>Uždara teritorija su vaizdo stebėjimo kameromis, rakinama laiptinė, nemokamas parkavimas. Šalia autobusų stotelė, MAXIMA ir IKI parduotuvės.</p>
      <h3>Kaina</h3>
      <p>Nuomos kaina vienam asmeniui – nuo 10 EUR už parą. Apgyvendiname iki 80 žmonių grupes. Išrašome sąskaitą faktūrą.</p>
    `,
  },
  {
    slug: "sandeliavimo-patalpu-nuoma-vilniuje-ko-ieskoti",
    title: "Sandėliavimo patalpų nuoma Vilniuje – ko ieškoti?",
    excerpt: "Rinkdamiesi sandėliavimo patalpas, atkreipkite dėmesį į teritorijos dydį, prieinamumą ir infrastruktūrą. Patarimai iš Metmedė patirties.",
    date: "2025-01-10",
    img: metmede3Img,
    content: `
      <h2>Kaip išsirinkti tinkamas sandėliavimo patalpas?</h2>
      <p>Sandėliavimo patalpų nuoma Vilniuje ir Vilniaus rajone yra populiarus sprendimas logistikos, gamybos ir prekybos įmonėms. Tačiau renkantis patalpas svarbu atsižvelgti į kelis pagrindinius kriterijus.</p>
      <h3>Teritorijos dydis ir prieiga</h3>
      <p>Didelė teritorija leidžia patogiai manevruoti sunkiasvorėms transporto priemonėms. UAB Metmedė valdo virš 5 ha teritoriją su patogia prieiga iš pagrindinių kelių.</p>
      <h3>Infrastruktūra</h3>
      <p>Elektros pajėgumai, vandentiekis, kanalizacija – visa tai turi būti pritaikyta jūsų veiklos specifikai. Metmedė teritorijoje yra nuosavos transformatorinės ir inžineriniai tinklai.</p>
      <h3>Plėtros perspektyvos</h3>
      <p>Verslui augant, gali prireikti daugiau patalpų. Svarbu rinktis teritoriją, kurioje yra galimybė plėstis. Metmedė teritorijoje galima statyti naujus pastatus.</p>
    `,
  },
];

export { blogPosts };

const NaujienosPage = () => {
  return (
    <Layout>
      <SEOHead
        title="Naujienos ir straipsniai | Patalpų nuoma Vilniuje – Metmedė"
        description="Naujausi straipsniai apie gamybinių patalpų nuomą, darbuotojų apgyvendinimą ir verslo infrastruktūrą Vilniaus rajone. Metmedė naujienos."
        canonical="https://metmede.lt/naujienos"
      />

      <section className="py-32 bg-card">
        <div className="container">
          <p className="text-sm tracking-[0.3em] uppercase text-muted-foreground mb-3">Naujienos</p>
          <h1 className="text-4xl md:text-5xl font-heading font-semibold text-foreground mb-16">
            Straipsniai ir naujienos
          </h1>

          <div className="grid md:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <Link key={post.slug} to={`/naujienos/${post.slug}`} className="group">
                <div className="overflow-hidden mb-4">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="w-full h-56 object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <time className="text-xs text-muted-foreground">{new Date(post.date).toLocaleDateString("lt-LT")}</time>
                <h2 className="text-lg font-heading font-semibold text-foreground mt-1 mb-2 group-hover:text-primary transition-colors">
                  {post.title}
                </h2>
                <p className="text-sm text-muted-foreground line-clamp-3">{post.excerpt}</p>
                <span className="inline-flex items-center gap-1 text-sm text-primary mt-3 font-medium">
                  Skaityti daugiau <ArrowRight className="h-3 w-3" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NaujienosPage;
