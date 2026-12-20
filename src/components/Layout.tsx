import { Outlet } from "react-router-dom";
import NavbarFloatingBar from "@/components/navbars/NavbarFloatingBar";
import FooterGiantWordmark from "@/components/sections/footer/FooterGiantWordmark";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="glass" data-pattern="columns">
      <header data-webild-section="Header">
        <NavbarFloatingBar
          brand="Deliano Wasserburg"
          navItems={[
            {
              name: "Kaffeesorten",
              href: "#services"
            },
            {
              name: "Über uns",
              href: "#cta"
            },
            {
              name: "Aufbereitung",
              href: "#process"
            },
            {
              name: "Bewertungen",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            },
            {
              name: "Kontakt",
              href: "#contact"
            }
          ]}
          button={{
            text: "Jetzt anfragen",
            href: "#contact"
          }}
          logoSrc="https://storage.googleapis.com/webild/users/user_3Nk1SfCPGYkN0rZqiALJ3R4gvdR/site/8ce3e08e-24db-4fed-96d1-d08d879e2a72.jpg"
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="glass" data-pattern="columns">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterGiantWordmark
          brand="Deliano Wasserburg"
          description="Exzellente Kaffees und Espressi, schonend handgeröstet in Wasserburg am Inn. Entdecke echtes Kaffeemacher-Handwerk."
          subscribe={{
            title: "Newsletter für frische Röstungen*",
            placeholder: "Deine E-Mail-Adresse",
            note: "*Nur Röstneuheiten und Tipps, kein Spam",
            button: "Abonnieren"
          }}
          columns={[
            {
              title: "Sortiment",
              links: [
                {
                  label: "Kaffee & Espresso",
                  href: "#services"
                },
                {
                  label: "Aufbereitung",
                  href: "#process"
                },
                {
                  label: "Unsere Rösterei",
                  href: "#cta"
                },
                {
                  label: "Kundenstimmen",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Service",
              links: [
                {
                  label: "Über uns",
                  href: "#hero"
                },
                {
                  label: "Häufige Fragen",
                  href: "#faq"
                },
                {
                  label: "Kontaktformular",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Kontakt",
              links: [
                {
                  label: "+4980711035653",
                  href: "tel:+4980711035653"
                },
                {
                  label: "info@deliano-kaffeeroesterei.de",
                  href: "mailto:info@deliano-kaffeeroesterei.de"
                },
                {
                  label: "Mo.-Sa. 9 - 17 Uhr",
                  href: "#contact"
                }
              ]
            }
          ]}
          socials={[
            {
              label: "Instagram",
              href: "#"
            },
            {
              label: "Facebook",
              href: "#"
            },
            {
              label: "LinkedIn",
              href: "#"
            }
          ]}
          legal={{
            text: "© 2026 Deliano Kaffeerösterei. Alle Rechte vorbehalten. Öffnungszeiten: Mo.-Sa. 9 - 17 Uhr.",
            links: [
              {
                label: "Impressum",
                href: "#"
              },
              {
                label: "Datenschutz",
                href: "#"
              },
              {
                label: "Widerrufsrecht",
                href: "#"
              }
            ]
          }}
          successText="Vielen Dank für deine Anmeldung!"
          sendingText="Wird gesendet..."
          errorText="Anmeldung fehlgeschlagen, bitte erneut versuchen."
          logoSrc="https://storage.googleapis.com/webild/users/user_3Nk1SfCPGYkN0rZqiALJ3R4gvdR/site/8ce3e08e-24db-4fed-96d1-d08d879e2a72.jpg"
        />
      </footer>
    </div>
  );
}
