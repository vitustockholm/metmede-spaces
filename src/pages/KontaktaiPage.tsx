import { useState } from "react";
import { Mail, Phone, MapPin, Clock, Send, ArrowRight } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import SEOHead from "@/components/SEOHead";
import Layout from "@/components/Layout";
import vieta from "@/assets/vieta.jpg";

type Category = "apgyvendinimas" | "gamybines" | "direktoriui";

const categoryLabels: Record<Category, string> = {
  apgyvendinimas: "Darbuotojų apgyvendinimas",
  gamybines: "Gamybinių patalpų nuoma",
  direktoriui: "Direktoriui",
};

const categoryEmails: Record<Category, string> = {
  apgyvendinimas: "andrius@metmede.lt",
  gamybines: "ramunas@metmede.lt",
  direktoriui: "ramunas@metmede.lt",
};

const rentalTypes = [
  { value: "trumpalaike", label: "Trumpalaikė nuoma (iki 1 mėn.)" },
  { value: "ilgalaike", label: "Ilgalaikė nuoma (1+ mėn.)" },
];

const KontaktaiPage = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = (searchParams.get("tema") as Category) || "apgyvendinimas";

  const [category, setCategory] = useState<Category>(initialCategory);
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    rentalType: "",
    people: "",
    area: "",
    startDate: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);

    // Build mailto link as fallback (no backend yet)
    const targetEmail = categoryEmails[category];
    const subject = encodeURIComponent(`Užklausa: ${categoryLabels[category]}`);
    const body = encodeURIComponent(
      `Vardas: ${formData.name}\nĮmonė: ${formData.company}\nEl. paštas: ${formData.email}\nTelefonas: ${formData.phone}\nNuomos tipas: ${formData.rentalType}\n${category === "apgyvendinimas" ? `Žmonių skaičius: ${formData.people}` : `Pageidaujamas plotas: ${formData.area}`}\nPageidaujama data: ${formData.startDate}\n\nŽinutė:\n${formData.message}`
    );

    window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;

    setTimeout(() => {
      setSending(false);
      toast.success("Atidaryta jūsų el. pašto programa. Išsiųskite laišką!");
    }, 500);
  };

  return (
    <Layout>
      <SEOHead
        title="Kontaktai ir užklausa | UAB Metmedė – patalpų nuoma Vilniuje"
        description="Susisiekite su UAB Metmedė dėl gamybinių patalpų nuomos ar darbuotojų apgyvendinimo Vilniuje. Užpildykite užklausos formą arba skambinkite +370 672 72921."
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

      {/* Hero */}
      <section className="relative h-[40vh] min-h-[350px] flex items-center overflow-hidden">
        <img src={vieta} alt="Metmedė vieta Skaidiškėse" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-foreground/60" />
        <div className="container relative z-10">
          <p className="text-sm tracking-[0.3em] uppercase text-primary-foreground/70 mb-3">Kontaktai</p>
          <h1 className="text-4xl md:text-5xl font-heading font-semibold text-primary-foreground">
            Susisiekite su mumis
          </h1>
          <p className="text-primary-foreground/70 mt-3 max-w-lg">
            Užpildykite užklausos formą ir mes susisieksime su jumis per 24 valandas
          </p>
        </div>
      </section>

      {/* Contact form + Info */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Form — takes 3 cols */}
            <div className="lg:col-span-3">
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-2">Užklausos forma</h2>
              <p className="text-sm text-muted-foreground mb-8">Pasirinkite temą ir užpildykite formą</p>

              {/* Category selector */}
              <div className="flex flex-wrap gap-2 mb-8">
                {(Object.keys(categoryLabels) as Category[]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`px-5 py-2.5 text-sm font-medium tracking-wide uppercase border transition-all duration-300 ${
                      category === cat
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground"
                    }`}
                  >
                    {categoryLabels[cat]}
                  </button>
                ))}
              </div>

              <p className="text-xs text-muted-foreground mb-6">
                Jūsų užklausa bus išsiųsta adresu: <span className="text-primary font-medium">{categoryEmails[category]}</span>
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Row: Name + Company */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="name" className="block text-xs font-medium text-foreground mb-1.5 tracking-wide uppercase">
                      Vardas, Pavardė *
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder="Jonas Jonaitis"
                    />
                  </div>
                  <div>
                    <label htmlFor="company" className="block text-xs font-medium text-foreground mb-1.5 tracking-wide uppercase">
                      Įmonė
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder="UAB Pavyzdys"
                    />
                  </div>
                </div>

                {/* Row: Email + Phone */}
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="email" className="block text-xs font-medium text-foreground mb-1.5 tracking-wide uppercase">
                      El. paštas *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder="jonas@imone.lt"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-medium text-foreground mb-1.5 tracking-wide uppercase">
                      Telefonas *
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                      placeholder="+370 600 00000"
                    />
                  </div>
                </div>

                {/* Rental type */}
                <div>
                  <label htmlFor="rentalType" className="block text-xs font-medium text-foreground mb-1.5 tracking-wide uppercase">
                    Nuomos tipas
                  </label>
                  <select
                    id="rentalType"
                    name="rentalType"
                    value={formData.rentalType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors appearance-none"
                  >
                    <option value="">Pasirinkite...</option>
                    {rentalTypes.map((rt) => (
                      <option key={rt.value} value={rt.value}>{rt.label}</option>
                    ))}
                  </select>
                </div>

                {/* Conditional: people count or area */}
                <div className="grid sm:grid-cols-2 gap-5">
                  {category === "apgyvendinimas" ? (
                    <div>
                      <label htmlFor="people" className="block text-xs font-medium text-foreground mb-1.5 tracking-wide uppercase">
                        Žmonių skaičius
                      </label>
                      <input
                        id="people"
                        name="people"
                        type="number"
                        min="1"
                        value={formData.people}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                        placeholder="pvz. 10"
                      />
                    </div>
                  ) : category === "gamybines" ? (
                    <div>
                      <label htmlFor="area" className="block text-xs font-medium text-foreground mb-1.5 tracking-wide uppercase">
                        Pageidaujamas plotas (kv.m)
                      </label>
                      <input
                        id="area"
                        name="area"
                        type="text"
                        value={formData.area}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                        placeholder="pvz. 200"
                      />
                    </div>
                  ) : null}

                  <div>
                    <label htmlFor="startDate" className="block text-xs font-medium text-foreground mb-1.5 tracking-wide uppercase">
                      Pageidaujama pradžios data
                    </label>
                    <input
                      id="startDate"
                      name="startDate"
                      type="date"
                      value={formData.startDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors"
                    />
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-xs font-medium text-foreground mb-1.5 tracking-wide uppercase">
                    Papildoma informacija
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-background border border-border text-foreground text-sm focus:outline-none focus:border-primary transition-colors resize-none"
                    placeholder="Aprašykite savo poreikius, pageidavimus ar papildomus klausimus..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm font-medium tracking-wide uppercase hover:bg-primary/90 transition-colors disabled:opacity-50"
                >
                  {sending ? "Siunčiama..." : "Siųsti užklausą"}
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>

            {/* Contact info — takes 2 cols */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-heading font-semibold text-foreground mb-8">Kontaktinė informacija</h2>

              <div className="space-y-6">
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

              {/* Map */}
              <div className="mt-8">
                <h3 className="text-lg font-heading font-semibold text-foreground mb-4">Kaip mus rasti</h3>
                <div className="w-full h-[300px] bg-muted">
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
        </div>
      </section>
    </Layout>
  );
};

export default KontaktaiPage;
