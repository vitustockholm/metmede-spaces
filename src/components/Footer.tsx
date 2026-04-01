import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div>
            <img src={logo} alt="Metmedė" className="h-14 w-auto brightness-0 invert mb-6" />
            <p className="text-sm leading-relaxed opacity-80">
              UAB Metmedė nuo 1997 metų užsiima gamybinių, administracinių ir gyvenamųjų patalpų nuoma Vilniaus rajone.
            </p>
          </div>

          <div>
            <h3 className="font-heading text-lg mb-4">Nuorodos</h3>
            <ul className="space-y-2 text-sm opacity-80">
              <li><Link to="/apie-mus" className="hover:opacity-100 transition-opacity">Apie mus</Link></li>
              <li><Link to="/gamybiniu-patalpu-nuoma" className="hover:opacity-100 transition-opacity">Gamybinės patalpos</Link></li>
              <li><Link to="/patalpu-nuoma-darbuotojams" className="hover:opacity-100 transition-opacity">Apgyvendinimas</Link></li>
              <li><Link to="/naujienos" className="hover:opacity-100 transition-opacity">Naujienos</Link></li>
              <li><Link to="/kontaktai" className="hover:opacity-100 transition-opacity">Kontaktai</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg mb-4">Kontaktai</h3>
            <ul className="space-y-3 text-sm opacity-80">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0" />
                Rudaminos g. 1A, Skaidiškės, LT-13275 Vilniaus r.
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                +370 672 72921
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                info@metmede.lt
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-lg mb-4">Rekvizitai</h3>
            <ul className="space-y-1 text-sm opacity-80">
              <li>UAB Metmedė</li>
              <li>Į.k. 123412715</li>
              <li>PVM kodas: LT234127113</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/20 mt-12 pt-8 text-center text-sm opacity-60">
          © {new Date().getFullYear()} UAB Metmedė. Visos teisės saugomos.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
