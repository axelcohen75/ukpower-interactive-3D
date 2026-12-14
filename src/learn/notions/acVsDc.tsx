/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Analogy, Fact, KeyIdea, NL, Related, Sources, type SourceLink } from "../components/blocks";
import { WaveWidget } from "../widgets/WaveWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";

const SOURCES: SourceLink[] = [
  { label: "Power 101, ch. 2: A Brief History of Electric Power (the current war, 50 vs 60 Hz)", url: "https://power101.morgandowney.com/chapters/history-of-electric-power" },
  { label: "Power 101, ch. 3: The Grid (what direct current changes, subsea cables)", url: "https://power101.morgandowney.com/chapters/the-grid" },
  { label: "Wikipedia: War of the currents", url: "https://en.wikipedia.org/wiki/War_of_the_currents" },
  { label: "Wikipedia: National Grid (Great Britain), interconnectors", url: "https://en.wikipedia.org/wiki/National_Grid_(Great_Britain)" },
];

function Facts({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <Fact title={fr ? "Edison contre Westinghouse" : "Edison versus Westinghouse"}>
        <p>
          {fr
            ? "Le premier réseau commercial, la centrale de Pearl Street d'Edison à Manhattan (4 septembre 1882), était en courant continu. Mais le DC se transforme mal : il faut produire près du client. Le transformateur, utilisé par William Stanley pour Westinghouse dès 1886, donne l'avantage à l'AC. La « guerre des courants » se termine en 1892 avec la création de General Electric."
            : "The first commercial network, Edison's Pearl Street station in Manhattan (4 September 1882), was direct current. But DC is hard to transform: you have to generate close to the customer. The transformer, used by William Stanley for Westinghouse from 1886, gave AC the edge. The \"war of the currents\" ended in 1892 with the creation of General Electric."}
        </p>
      </Fact>
      <Fact title={fr ? "Le DC partout autour de toi" : "DC all around you"}>
        <p>
          {fr
            ? "Panneaux solaires et batteries produisent du continu ; ton téléphone, ton ordinateur et les LED en consomment. Entre les deux, des onduleurs et des chargeurs convertissent sans arrêt. Le réseau est en AC, mais une part croissante de ce qui s'y branche est en DC."
            : "Solar panels and batteries produce direct current; your phone, laptop and LEDs consume it. In between, inverters and chargers convert all the time. The grid is AC, but a growing share of what plugs into it is DC."}
        </p>
      </Fact>
    </>
  );
}

function Simple({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <>
        <p>
          Le courant, c'est un déplacement de charges électriques dans un conducteur. Il en existe deux formes :
        </p>
        <ul>
          <li>
            le <b>courant continu</b> (DC) circule toujours dans le même sens, comme celui d'une pile ;
          </li>
          <li>
            le <b>courant alternatif</b> (AC) change de sens en permanence : c'est celui du réseau et de tes prises.
          </li>
        </ul>
        <Analogy>
          <p>
            Le DC, c'est de l'eau qui coule tranquillement dans un tuyau, toujours dans le même sens. L'AC, c'est la même
            eau qui fait des allers-retours très rapides dans le tuyau : elle ne va nulle part, mais elle transmet quand même
            de l'énergie, comme une scie qu'on pousse et qu'on tire.
          </p>
        </Analogy>
        <WaveWidget />
        <KeyIdea>
          La « fréquence » du réseau, c'est le rythme de ces allers-retours : 50 cycles par seconde en GB. Elle n'a de sens
          que parce que le courant est alternatif.
        </KeyIdea>
        <Facts lang={lang} />
      </>
    );
  }
  return (
    <>
      <p>Current is the movement of electric charge through a conductor. It comes in two forms:</p>
      <ul>
        <li>
          <b>direct current</b> (DC) always flows the same way, like a battery's;
        </li>
        <li>
          <b>alternating current</b> (AC) keeps reversing direction: it's what the grid and your sockets carry.
        </li>
      </ul>
      <Analogy>
        <p>
          DC is water flowing steadily one way through a pipe. AC is the same water sloshing back and forth very fast in the
          pipe: it goes nowhere, but still delivers energy, like a saw you push and pull.
        </p>
      </Analogy>
      <WaveWidget />
      <KeyIdea>
        The grid's "frequency" is the rhythm of that back-and-forth: 50 cycles a second in GB. It only makes sense because
        the current alternates.
      </KeyIdea>
      <Facts lang={lang} />
    </>
  );
}

function Detailed({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <>
        <h2>Les deux formes de courant</h2>
        <ul>
          <li>
            <b>Courant continu (DC)</b> : les charges circulent dans <b>un seul sens</b>, avec une intensité stable. C'est
            ce que produit une batterie : du + vers le −, sans jamais s'inverser.
          </li>
          <li>
            <b>Courant alternatif (AC)</b> : le sens du courant <b>s'inverse en permanence</b>. En GB, l'onde fait 50
            cycles complets par seconde (50 Hz) : un cycle toutes les 20 millisecondes, et donc <b>100 changements de
            sens par seconde</b> (deux par cycle).
          </li>
        </ul>
        <WaveWidget />

        <h2>Les « 230 V » ne sont pas un maximum</h2>
        <p>
          La tension d'une prise AC monte et descend sans arrêt. Les « 230 V » sont une valeur <b>efficace</b> (RMS) : la
          tension continue qui produirait la même chaleur dans une bouilloire. L'onde culmine en réalité à 230 × √2,
          environ <b>325 V</b>, puis descend à −325 V. Même logique pour les kV du réseau.
        </p>

        <h2>Pourquoi le réseau est en alternatif</h2>
        <p>
          Parce qu'un <b>transformateur</b> sait facilement élever ou abaisser une tension alternative : haute tension pour
          transporter avec peu de pertes, basse tension pour la maison. Un transformateur a besoin d'un courant qui varie ;
          avec du continu, changer de tension était bien plus difficile à l'époque où le réseau s'est construit.
        </p>
        <Related slug="physics">
          C'est la conséquence directe des pertes en R × I² : on veut transporter à très haute tension, et l'AC est ce qui a
          rendu ça facile.
        </Related>
        <p>Deux conséquences propres à l'AC, qui structurent tout le reste du site :</p>
        <ul>
          <li>
            la <b>fréquence</b> comme indicateur de santé du réseau : elle n'existe que parce que le courant alterne ;
          </li>
          <li>
            la <b>puissance réactive</b> : quand tension et courant se décalent dans leurs oscillations. En continu, ce
            phénomène n'existe pas (voir <NL slug="physics">la physique qui façonne le marché</NL>).
          </li>
        </ul>
        <Related slug="frequency">
          50 Hz, c'est la cible. Dès que l'offre et la demande divergent, la fréquence dévie, et c'est le signal que NESO
          surveille en continu.
        </Related>

        <h2>Le retour du continu : le HVDC</h2>
        <p>
          Le DC fait son retour pour deux usages où il bat l'AC :
        </p>
        <ul>
          <li>
            <b>Les longues distances et les câbles sous-marins</b> : Power 101 cite environ 3 % de pertes par millier de
            kilomètres en HVDC, contre près de 7 % en AC.
          </li>
          <li>
            <b>Relier deux réseaux synchrones différents</b> : le continu n'a pas de fréquence, donc pas besoin de mettre
            les deux systèmes en cadence. Toutes les interconnexions de la GB vers l'étranger sont en HVDC, sauf une petite
            liaison AC de 40 MW vers l'île de Man.
          </li>
        </ul>
        <p>
          Chaque liaison HVDC a une station de conversion à chaque bout : AC vers DC au départ, DC vers AC à l'arrivée.
          Les mêmes convertisseurs (onduleurs) relient aussi le solaire, l'éolien moderne et les batteries au réseau, et
          ça a une conséquence importante : contrairement aux grosses turbines qui tournent en cadence avec le réseau, ils
          n'apportent pas d'inertie naturelle.
        </p>
        <Related slug="power-is-different">
          Le HVDC est la porte entre réseaux synchrones : c'est lui qui rend la géographie de l'électricité « captive » mais
          pas totalement fermée.
        </Related>
        <Facts lang={lang} />
        <Sources items={SOURCES} />
      </>
    );
  }
  return (
    <>
      <h2>The two forms of current</h2>
      <ul>
        <li>
          <b>Direct current (DC)</b>: charge flows in <b>one direction only</b>, at a steady intensity. It's what a battery
          produces: from + to −, never switching.
        </li>
        <li>
          <b>Alternating current (AC)</b>: the direction of flow <b>keeps reversing</b>. In GB the wave makes 50 full cycles
          a second (50 Hz): one cycle every 20 milliseconds, and so <b>100 changes of direction a second</b> (two per
          cycle).
        </li>
      </ul>
      <WaveWidget />

      <h2>"230 V" isn't a maximum</h2>
      <p>
        The voltage at an AC socket rises and falls constantly. "230 V" is an <b>RMS</b> value: the DC voltage that would
        produce the same heat in a kettle. The wave actually peaks at 230 × √2, about <b>325 V</b>, then swings to −325 V.
        Same logic for the grid's kV.
      </p>

      <h2>Why the grid runs on AC</h2>
      <p>
        Because a <b>transformer</b> can easily step AC voltage up or down: high voltage to transport with few losses, low
        voltage for the home. A transformer needs a changing current; with DC, changing voltage was far harder at the time
        the grid was built.
      </p>
      <Related slug="physics">
        It's the direct consequence of R × I² losses: you want to transmit at very high voltage, and AC is what made that
        easy.
      </Related>
      <p>Two consequences specific to AC, which shape the rest of this site:</p>
      <ul>
        <li>
          <b>frequency</b> as the grid's health indicator: it only exists because the current alternates;
        </li>
        <li>
          <b>reactive power</b>: when voltage and current drift apart in their oscillations. On DC, it doesn't exist at all
          (see <NL slug="physics">the physics that shapes the market</NL>).
        </li>
      </ul>
      <Related slug="frequency">
        50 Hz is the target. As soon as supply and demand diverge, frequency deviates, and that's the signal NESO watches
        continuously.
      </Related>

      <h2>DC's comeback: HVDC</h2>
      <p>DC is back for two uses where it beats AC:</p>
      <ul>
        <li>
          <b>Long distances and subsea cables</b>: Power 101 cites roughly 3% losses per thousand kilometres for HVDC, against
          nearer 7% for AC.
        </li>
        <li>
          <b>Linking two different synchronous areas</b>: DC has no frequency, so the two systems don't need to turn in
          lockstep. Every GB interconnector abroad is HVDC, except a small 40 MW AC link to the Isle of Man.
        </li>
      </ul>
      <p>
        Every HVDC link has a converter station at each end: AC to DC on the way out, DC to AC on arrival. The same
        converters (inverters) also connect solar, modern wind and batteries to the grid, with an important consequence:
        unlike big turbines spinning in lockstep with the grid, they bring no natural inertia.
      </p>
      <Related slug="power-is-different">
        HVDC is the door between synchronous areas: it's what makes power's geography "captive" but not entirely closed.
      </Related>
      <Facts lang={lang} />
      <Sources items={SOURCES} />
    </>
  );
}

export const acVsDc: NotionContent = {
  slug: "ac-vs-dc",
  minutes: 7,
  lede: {
    en: "DC flows one way; AC reverses direction continuously, 50 full cycles a second in GB. The grid runs on AC because transformers make changing voltage easy, and DC is coming back to link grids and cross seas.",
    fr: "Le DC circule dans un seul sens ; l'AC s'inverse en permanence, 50 cycles complets par seconde en GB. Le réseau est en AC parce que les transformateurs changent facilement la tension, et le DC revient pour relier des réseaux et traverser les mers.",
  },
  prereqs: ["physics"],
  Simple,
  Detailed,
  pitfalls: [
    {
      myth: { en: "“50 Hz means the current changes direction 50 times a second.”", fr: "« 50 Hz, c'est 50 changements de sens par seconde. »" },
      truth: {
        en: "50 Hz is 50 full cycles. Each cycle has two reversals, so the current changes direction 100 times a second.",
        fr: "50 Hz, ce sont 50 cycles complets. Chaque cycle compte deux inversions, donc le courant change de sens 100 fois par seconde.",
      },
    },
    {
      myth: { en: "“230 V is the most the socket ever reaches.”", fr: "« 230 V, c'est le maximum que la prise atteint. »" },
      truth: {
        en: "230 V is the RMS value. The wave peaks at about 325 V.",
        fr: "230 V est la valeur efficace (RMS). L'onde culmine vers 325 V.",
      },
    },
    {
      myth: { en: "“DC lost the war, so it's obsolete.”", fr: "« Le DC a perdu la guerre, il est obsolète. »" },
      truth: {
        en: "It carries GB's interconnectors and powers solar, batteries and electronics. It lost the distribution grid, not the future.",
        fr: "Il fait passer les interconnexions GB et alimente solaire, batteries et électronique. Il a perdu le réseau de distribution, pas l'avenir.",
      },
    },
  ],
  quiz: [
    {
      q: { en: "How long does one AC cycle last in GB?", fr: "Combien de temps dure un cycle AC en GB ?" },
      a: { en: "1 / 50 Hz = 20 milliseconds.", fr: "1 / 50 Hz = 20 millisecondes." },
    },
    {
      q: {
        en: "Why are GB's links to France and Norway DC rather than AC?",
        fr: "Pourquoi les liaisons GB vers la France et la Norvège sont-elles en DC plutôt qu'en AC ?",
      },
      a: {
        en: "They connect different synchronous areas (DC has no frequency to match), and they're long subsea cables, where DC loses less.",
        fr: "Elles relient des réseaux synchrones différents (le DC n'a pas de fréquence à faire correspondre), et ce sont de longs câbles sous-marins, où le DC perd moins.",
      },
    },
    {
      q: {
        en: "What's the peak voltage of a 230 V RMS supply?",
        fr: "Quelle est la tension de crête d'une alimentation à 230 V efficaces ?",
      },
      a: { en: "230 × √2 ≈ 325 V.", fr: "230 × √2 ≈ 325 V." },
    },
  ],
};
