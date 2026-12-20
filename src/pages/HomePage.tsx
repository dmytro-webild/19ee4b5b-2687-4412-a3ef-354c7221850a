import HeroFloatingModel from "@/components/sections/hero/HeroFloatingModel";
import CtaScrubStatement from "@/components/sections/statement/CtaScrubStatement";
import ServicesTiltBento from "@/components/sections/features/ServicesTiltBento";
import ProcessDashedTrack from "@/components/sections/features/ProcessDashedTrack";
import TestimonialDragCards from "@/components/sections/testimonial/TestimonialDragCards";
import FaqBoxedAccordion from "@/components/sections/faq/FaqBoxedAccordion";
import ContactOutlineForm from "@/components/sections/contact/ContactOutlineForm";
import ScrollToneBackdrop from "@/components/kit/ScrollToneBackdrop";
import LoaderGridWordmark from "@/components/loaders/LoaderGridWordmark";

export default function HomePage() {
  return (
    <>
      <ScrollToneBackdrop

      />

      <LoaderGridWordmark
        brand="Deliano Wasserburg"
        status="Handverlesene Bohnen werden geröstet..."
      />

      <div id="hero" data-webild-section="HeroFloatingModel" data-webild-section-id="HeroFloatingModel-1" data-section="hero" data-scene>
        <HeroFloatingModel
          modelSrc="https://storage.googleapis.com/webild/default/models/supplement-jar/model.16a424ede095.glb"
          modelScale={1.2}
          title={[
            "Deliano",
            "Kaffee"
          ]}
          subtitle="Handverlesener Kaffee aus Wasserburg."
          tags={[
            {
              label: "Von Hand",
              caption: "Schonende Röstung"
            },
            {
              label: "Wasserburg",
              caption: "Eigene Rösterei"
            }
          ]}
          marker="48.05 N / 12.23 E"
          strip={[
            {
              value: "100%",
              caption: "Arabica Bohnen"
            },
            {
              value: "Frisch",
              caption: "Handgeröstet"
            },
            {
              value: "100%",
              caption: "Handarbeit"
            },
            {
              value: "Bayern",
              caption: "Rösterei Ort"
            }
          ]}
          productLabel="Handgerösteter Espresso - Black Edition"
          productName="Wasserburg Dark"
          productSpec="500 g Aromadose"
          stats={[
            {
              value: "500 g",
              caption: "Inhalt"
            },
            {
              value: "100%",
              caption: "Arabica"
            },
            {
              value: "0 g",
              caption: "Zusätze"
            },
            {
              value: "Frisch",
              caption: "Geröstet"
            }
          ]}
          detailsLabel="Zutaten & Röstung"
          details="100% handverlesene Arabica Kaffeebohnen, dunkel im Trommelröster geröstet, frisch in der edlen schwarze Aromadose verpackt."
          descriptionLabel="Über die schwarze Dose"
          description="Unsere Black Edition bringt die intensivste Röstung von Deliano Wasserburg zu dir nach Hause. In der mattschwarzen Dose ist dein Kaffee optimal vor Licht und Luft geschützt."
          button={{
            text: "Dose drehen"
          }}
          introDelay={1}
        />
      </div>

      <div id="cta" data-webild-section="CtaScrubStatement" data-webild-section-id="CtaScrubStatement-1" data-section="cta" data-scene>
        <CtaScrubStatement
          title="Kaffee wird wieder zelebriert"
          accentWord="zelebriert"
          tag="Über uns"
          subline="Slow Coffee Trend"
          primaryButton={{
            text: "Mehr erfahren",
            href: "#services"
          }}
          items={[
            {
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Nk1SfCPGYkN0rZqiALJ3R4gvdR/site/6c28b8a0-ee94-47df-9488-a72d0069b71a.webp",
              imageAlt: "A bag of Deliano coffee with an owl illustration."
            }
          ]}
          cardImageSrc="https://storage.googleapis.com/webild/users/user_3Nk1SfCPGYkN0rZqiALJ3R4gvdR/site/c7450c51-a13d-4320-aa48-461a6fc8a2c8.webp"
          cardImageAlt="A man inspecting roasted coffee beans in a roaster."
        />
      </div>

      <div id="services" data-webild-section="ServicesTiltBento" data-webild-section-id="ServicesTiltBento-1" data-section="services">
        <ServicesTiltBento
          label="Unser Sortiment"
          sublabel="Handverlesene Spezialitäten"
          title="Unser Kaffee und unser Espresso"
          counterLabel="Alle Sorten"
          imageSrc="https://storage.googleapis.com/webild/users/user_3Nk1SfCPGYkN0rZqiALJ3R4gvdR/site/c039960f-7a28-4e49-abfa-bd939e227105.webp"
          imageAlt="Wieder verfügbar: Indien Dry Aged Espresso Bio ☕"
          items={[
            {
              title: "Indien Dry Aged Bio",
              description: "Wieder verfügbar: Ein besonderes Geschmackserlebnis.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Nk1SfCPGYkN0rZqiALJ3R4gvdR/site/8b6c170f-972c-4288-b212-7b970f72dd4e.webp",
              imageAlt: "Two men raking coffee beans on a drying patio.",
              href: "#contact"
            },
            {
              title: "Wush Wush Arabica",
              description: "Eine besondere Arabica-Varietät, handverlesen.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Nk1SfCPGYkN0rZqiALJ3R4gvdR/site/47d37a88-7e90-43db-81d9-8450dcf66c15.webp",
              imageAlt: "🌱 Wush Wush – eine besondere Arabica-Varietät",
              href: "#contact"
            },
            {
              title: "Spezial Kaffee",
              description: "Exzellente Röstung für echte Liebhaber.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Nk1SfCPGYkN0rZqiALJ3R4gvdR/site/8dbb9369-2cb3-40df-9b27-81582e42bb1a.webp",
              imageAlt: "A bag of Deliano coffee with a tiger illustration.",
              href: "#contact"
            },
            {
              title: "Zubehör & Lagerung",
              description: "Reichhaltiges Zubehör für die Zubereitung zu Hause.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Nk1SfCPGYkN0rZqiALJ3R4gvdR/site/2e6a97b5-d20a-497e-8aa0-26d3608d59b1.webp",
              imageAlt: "A group of people standing outside a building.",
              href: "#contact"
            },
            {
              title: "Kaffee Sets",
              description: "Perfekt zum Verschenken oder Genießen.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Nk1SfCPGYkN0rZqiALJ3R4gvdR/site/2135d434-78ad-4546-abcc-885bdeddd264.webp",
              imageAlt: "An AeroPress coffee maker brewing coffee into a glass cup.",
              href: "#contact"
            },
            {
              title: "Espresso Auswahl",
              description: "Unsere exklusivsten Sorten aus aller Welt.",
              imageSrc: "https://storage.googleapis.com/webild/users/user_3Nk1SfCPGYkN0rZqiALJ3R4gvdR/site/7ac4575f-c0d1-45d8-bcf5-e6e3a7f44982.webp",
              imageAlt: "A diagram showing the anatomy of a coffee cherry.",
              href: "#contact"
            }
          ]}
        />
      </div>

      <div id="process" data-webild-section="ProcessDashedTrack" data-webild-section-id="ProcessDashedTrack-1" data-section="process">
        <ProcessDashedTrack
          label="Wissen"
          sublabel="Herkunft und Erzeugung"
          title="Unsere Aufbereitung"
          stepLabel="Typ"
          items={[
            {
              title: "Natural",
              description: "Die Bohne wird samt Schleimschicht getrocknet, was die Süße intensiviert."
            },
            {
              title: "Pulped Natural",
              description: "Ein Verfahren, das die fruchtigen Noten der Bohne besonders betont."
            },
            {
              title: "Fully Washed",
              description: "Ein sauberer, brillanter Geschmack durch nasse Aufbereitung."
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialDragCards" data-webild-section-id="TestimonialDragCards-1" data-section="testimonial">
        <TestimonialDragCards
          title="Was unsere Kunden sagen"
          tag="Kundenstimmen"
          subline="Erfahrungen unserer Kaffeeliebhaber."
          asideImageSrc="https://img.b2bpic.net/free-photo/scattered-coffee-beans_23-2148180175.jpg"
          asideImageAlt="Scattered coffee beans"
          items={[
            {
              quote: "Der schonend handgeröstete Espresso aus Wasserburg ist absolut fantastisch. Die cremig-nussige Note überzeugt mich jeden Morgen.",
              name: "Sarah M.",
              role: "Kaffeekennerin, Wasserburg",
              imageSrc: "https://img.b2bpic.net/free-photo/lovely-woman-with-mug-looking-camera_23-2147770085.jpg",
              imageAlt: "Lovely woman with mug looking at camera"
            },
            {
              quote: "Als Barista-Fan schätze ich die handwerkliche Röstung und die herausragende Bohnenqualität von Deliano Wasserburg sehr.",
              name: "Thomas H.",
              role: "Barista-Fan",
              imageSrc: "https://img.b2bpic.net/free-photo/freelancer-posing-with-laptop-cup-coffee_651396-1001.jpg",
              imageAlt: "Freelancer posing with laptop and cup of coffee"
            },
            {
              quote: "Für mein tägliches Slow-Coffee-Ritual kaufe ich nur noch hier. Der sanfte Geschmack und das Aroma sind einmalig.",
              name: "Julia P.",
              role: "Slow-Coffee Genießerin",
              imageSrc: "https://img.b2bpic.net/free-photo/young-woman-drinking-coffee-cafe_1303-25716.jpg",
              imageAlt: "Young woman drinking coffee in a cafe"
            },
            {
              quote: "Der Espresso ist perfekt ausbalanciert, mit einer wunderbaren Crema und feinen Nussnoten. Beste Qualität aus Wasserburg!",
              name: "Markus K.",
              role: "Espresso-Liebhaber",
              imageSrc: "https://img.b2bpic.net/free-photo/hand-is-holding-coffee-cup-men-are-drinking-morning-coffee-with-green-background-outside-man-hands-holding-cup-coffee-cafe-outdoors-summer_1391-263.jpg",
              imageAlt: "Hand is holding a coffee cup.Men are drinking morning coffee  with a green background outside. Man hands holding cup of coffee at cafe outdoors summer"
            },
            {
              quote: "Wir bestellen den Kaffee regelmäßig für zu Hause. Man schmeckt die handwerkliche Rösterfahrung in jeder einzelnen Tasse.",
              name: "Elena S.",
              role: "Genießerin",
              imageSrc: "https://img.b2bpic.net/free-photo/attractive-young-woman-with-cup-hot-drink-blurred-background_169016-15127.jpg",
              imageAlt: "Attractive young woman with a cup of hot drink on a blurred background"
            },
            {
              quote: "Die Rösterzeugnisse von Deliano sind unser absolutes Highlight im Büro. Alle Kollegen lieben den vollmundigen Geschmack.",
              name: "Moritz Wagner",
              role: "Stammkunde, Wasserburg",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-young-latin-man-holding-cup-coffee-while-walking-outdoors-street_58466-15612.jpg",
              imageAlt: "Portrait of young latin man holding a cup of coffee while walking outdoors on the street"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqBoxedAccordion" data-webild-section-id="FaqBoxedAccordion-1" data-section="faq">
        <FaqBoxedAccordion
          title="Häufig gestellte Fragen"
          tag="FAQ"
          subline="Alles Wichtige zu Versand und Produkten"
          items={[
            {
              question: "Wo finde ich Informationen zu Widerruf?",
              answer: "Widerrufsrecht und Formulare findest du direkt unter unseren rechtlichen Hinweisen."
            },
            {
              question: "Bietet ihr auch Zubehör an?",
              answer: "Ja, wir bieten ein reichhaltiges Zubehör für die Lagerung und Zubereitung an."
            },
            {
              question: "Wie wird versandt?",
              answer: "Jede Bestellung wird sorgsam aromageschützt verpackt und verschickt."
            },
            {
              question: "Wie werden die Kaffeebohnen geröstet?",
              answer: "Wir rösten unsere Kaffees und Espressi schonend im handwerklichen Trommelröstverfahren in Wasserburg für optimalen Geschmack."
            },
            {
              question: "Wie lauten die Öffnungszeiten in Wasserburg?",
              answer: "Unser Team ist von Montag bis Samstag zwischen 9 und 17 Uhr vor Ort in Wasserburg für dich da."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactOutlineForm" data-webild-section-id="ContactOutlineForm-1" data-section="contact">
        <ContactOutlineForm
          title="Kontakt zur Rösterei"
          fields={{
            name: "Ihr Name",
            email: "E-Mail-Adresse",
            message: "Ihre Nachricht"
          }}
          button={{
            text: "Nachricht senden"
          }}
          note="*Wir antworten innerhalb von 24 Std."
          imageSrc="https://img.b2bpic.net/free-photo/old-grinder-near-coffee-beans_23-2147710804.jpg"
          imageAlt="Old grinder near coffee beans"
          successText="Vielen Dank! Nachricht wurde gesendet."
          sendingText="Wird gesendet..."
          errorText="Fehler beim Senden. Bitte erneut versuchen."
        />
      </div>
    </>
  );
}
