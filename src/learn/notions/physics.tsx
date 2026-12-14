/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Analogy, Fact, KeyIdea, NL, RealWorld, Related, Sources, type SourceLink } from "../components/blocks";
import { LossesWidget } from "../widgets/LossesWidget";
import { PhaseWidget } from "../widgets/PhaseWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";

const SOURCES: SourceLink[] = [
  { label: "Power 101, ch. 3: The Grid (voltage, losses, HVDC)", url: "https://power101.morgandowney.com/chapters/the-grid" },
  { label: "Power 101, ch. 6: Inertia, Voltage and Grid Strength (reactive power, Iberia 2025)", url: "https://power101.morgandowney.com/chapters/inertia-voltage-and-grid-strength" },
  { label: "Power 101, ch. 2: A Brief History of Electric Power", url: "https://power101.morgandowney.com/chapters/history-of-electric-power" },
  { label: "Wikipedia: National Grid (Great Britain), transmission voltages", url: "https://en.wikipedia.org/wiki/National_Grid_(Great_Britain)" },
  { label: "Wikipedia: War of the currents", url: "https://en.wikipedia.org/wiki/War_of_the_currents" },
];

function VoltageLadder({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  const rows: [string, string][] = fr
    ? [
        ["400 kV et 275 kV", "Transport (le réseau de National Grid ET) : les « autoroutes »"],
        ["132 kV", "Transport en Écosse, distribution haute tension en Angleterre et au pays de Galles"],
        ["33 kV et 11 kV", "Distribution régionale et locale (les DNO)"],
        ["230 V", "La prise chez toi"],
      ]
    : [
        ["400 kV and 275 kV", "Transmission (National Grid ET's network): the \"motorways\""],
        ["132 kV", "Transmission in Scotland, high-voltage distribution in England and Wales"],
        ["33 kV and 11 kV", "Regional and local distribution (the DNOs)"],
        ["230 V", "The socket in your home"],
      ];
  return (
    <div className="lr-table-wrap">
      <table className="lr-table">
        <thead>
          <tr>
            <th>{fr ? "Tension" : "Voltage"}</th>
            <th>{fr ? "Où on la trouve en GB" : "Where you find it in GB"}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>
              <td>
                <b>{r[0]}</b>
              </td>
              <td>{r[1]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Real({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <RealWorld title="Espagne et Portugal, 28 avril 2025 : quand la tension lâche">
        <p>
          Le 28 avril 2025, la péninsule ibérique subit un blackout quasi total : selon Power 101, quelque chose comme{" "}
          <b>15 GW de production se déconnectent d'eux-mêmes</b>. Power 101 traite cet épisode dans son chapitre sur la
          tension et la puissance réactive, et rapporte que le panel d'experts d'ENTSO-E n'a pas retenu le manque d'inertie
          comme cause racine.
        </p>
        <p>
          Retiens l'idée : un réseau peut avoir assez d'énergie et pourtant s'effondrer si la tension n'est plus tenue
          localement. Ce n'est pas un problème de MW, c'est un problème de MVAr.
        </p>
      </RealWorld>
    );
  }
  return (
    <RealWorld title="Spain and Portugal, 28 April 2025: when voltage gives way">
      <p>
        On 28 April 2025, the Iberian peninsula suffered a near-total blackout: according to Power 101, something close to{" "}
        <b>15 GW of generation disconnected itself</b>. Power 101 covers the event in its chapter on voltage and reactive
        power, and reports that the ENTSO-E expert panel did not find low inertia to be the root cause.
      </p>
      <p>
        The idea to keep: a grid can have enough energy and still collapse if voltage isn't held locally. It's not a MW
        problem, it's a MVAr problem.
      </p>
    </RealWorld>
  );
}

function Facts({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <Fact title={fr ? "La guerre des courants" : "The war of the currents"}>
        <p>
          {fr
            ? "À la fin des années 1880, Edison défend le courant continu, Westinghouse le courant alternatif. Edison avait ouvert sa centrale de Pearl Street, à Manhattan, le 4 septembre 1882. Mais le transformateur donne un avantage décisif à l'AC : en 1886, William Stanley éclaire Great Barrington, dans le Massachusetts, pour Westinghouse, en élevant puis abaissant la tension. La fusion d'Edison Electric avec Thomson-Houston pour former General Electric, en 1892, met fin à la guerre."
            : "In the late 1880s, Edison championed direct current and Westinghouse alternating current. Edison had opened his Pearl Street station in Manhattan on 4 September 1882. But the transformer gave AC the key advantage: in 1886, William Stanley lit Great Barrington, Massachusetts, for Westinghouse by stepping the voltage up and back down. The merger of Edison Electric with Thomson-Houston into General Electric, in 1892, ended the war."}
        </p>
      </Fact>
      <Fact title={fr ? "Pourquoi 50 Hz en Europe et 60 Hz en Amérique ?" : "Why 50 Hz in Europe and 60 Hz in America?"}>
        <p>
          {fr
            ? "Pas pour une raison physique profonde : selon Power 101, Westinghouse se fixe sur 60 Hz vers 1891, tandis que les machines à 50 Hz d'AEG imposent ce standard en Allemagne, puis en Europe. Un siècle plus tard, les deux mondes vivent avec ce choix d'industriels."
            : "Not for any deep physical reason: according to Power 101, Westinghouse settled on 60 Hz around 1891, while AEG's 50-cycle machines made fifty the German standard, and then Europe's. A century on, both worlds still live with those manufacturers' choices."}
        </p>
      </Fact>
      <Fact title={fr ? "Pourquoi le continu revient pour les longues distances" : "Why DC is back for long distances"}>
        <p>
          {fr
            ? "Power 101 donne des pertes d'environ 3 % par millier de kilomètres en HVDC, contre près de 7 % en courant alternatif. Ajoute l'absence de fréquence à synchroniser, et tu comprends pourquoi les câbles sous-marins vers la France, la Norvège ou le Danemark sont tous en continu."
            : "Power 101 puts HVDC losses at roughly 3% per thousand kilometres, against nearer 7% for AC. Add the lack of any frequency to synchronise, and you see why the subsea cables to France, Norway or Denmark are all DC."}
        </p>
      </Fact>
    </>
  );
}

function Simple({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <>
        <p>Trois faits physiques expliquent presque tout ce qui est structurel sur les marchés de l'électricité :</p>
        <ul>
          <li>
            les pertes dans un câble suivent le <b>carré du courant</b>, d'où le transport à très haute tension ;
          </li>
          <li>
            tension × courant ne donne des watts « utiles » que si les deux sont <b>en phase</b>, d'où la puissance
            réactive ;
          </li>
          <li>
            l'électricité est un <b>processus</b>, pas une substance : il n'y a rien à stocker entre production et
            consommation.
          </li>
        </ul>
        <Analogy>
          <p>
            Pense à de l'eau dans un tuyau. La tension, c'est la pression ; le courant, c'est le débit. Les frottements (la
            chaleur perdue) grimpent très vite avec le débit. Pour livrer beaucoup d'eau loin, on pousse plus fort avec un
            débit plus faible, plutôt que de faire couler un torrent.
          </p>
        </Analogy>
        <LossesWidget />
        <KeyIdea>
          Même puissance, tension doublée : le courant est divisé par deux et les pertes par quatre. C'est toute la raison
          d'être du réseau à 400 kV.
        </KeyIdea>
        <p>
          Le deuxième fait, la puissance réactive, se voit dans la version détaillée. Le troisième est la racine physique de
          la contrainte « aucun tampon » (voir <NL slug="power-is-different">ce qui rend l'électricité unique</NL>).
        </p>
        <Real lang={lang} />
        <Facts lang={lang} />
      </>
    );
  }
  return (
    <>
      <p>Three physical facts explain almost everything structural about power markets:</p>
      <ul>
        <li>
          losses in a cable grow with the <b>square of the current</b>, hence very high-voltage transmission;
        </li>
        <li>
          voltage × current only gives "useful" watts when the two move <b>in step</b>, hence reactive power;
        </li>
        <li>
          electricity is a <b>process</b>, not a substance: there's nothing to store between production and consumption.
        </li>
      </ul>
      <Analogy>
        <p>
          Think of water in a pipe. Voltage is the pressure; current is the flow. Friction (the heat lost) climbs very fast
          with the flow. To deliver a lot of water far away, you push harder with a smaller flow, rather than send a
          torrent.
        </p>
      </Analogy>
      <LossesWidget />
      <KeyIdea>
        Same power, double the voltage: the current halves and the losses fall by four. That's the whole reason the 400 kV
        grid exists.
      </KeyIdea>
      <p>
        The second fact, reactive power, is in the detailed version. The third is the physical root of the "no buffer"
        constraint (see <NL slug="power-is-different">what makes power different</NL>).
      </p>
      <Real lang={lang} />
      <Facts lang={lang} />
    </>
  );
}

function Detailed({ lang }: { lang: Lang }) {
  if (lang === "fr") {
    return (
      <>
        <h2>Fait n° 1 : les pertes suivent le carré du courant</h2>
        <p>
          La puissance transportée vaut tension × courant (P = V × I). Mais un câble a une résistance R, et la chaleur
          qu'il dissipe vaut <b>R × I²</b>. Doubler le courant quadruple les pertes. On peut au contraire envoyer la même
          puissance avec une tension deux fois plus haute et un courant deux fois plus faible : les pertes tombent au
          quart.
        </p>
        <p>
          C'est toute la raison pour laquelle le transport tourne à des centaines de kV alors qu'une prise tourne à 230 V :
          minimiser le courant, donc les pertes, sur de longues distances. Comme le résume Power 101 : envoyer la même
          puissance à plus haute tension, c'est moins de courant, et moins de courant, ce sont des pertes bien plus
          faibles. Les pertes ne disparaissent jamais : aux États-Unis, celles du transport et de la distribution
          tournent autour de 5,9 % selon Power 101.
        </p>
        <LossesWidget />
        <p>En GB, l'échelle des tensions ressemble à ceci :</p>
        <VoltageLadder lang={lang} />
        <Related slug="transmission">
          Le transport, c'est ce réseau à 400 et 275 kV et son propriétaire, National Grid ET. Sa page explique qui le
          gère et comment il est rémunéré.
        </Related>

        <h2>Fait n° 2 : V × I ne donne pas toujours des watts</h2>
        <p>
          V × I donne des watts « réels » en courant continu, ou en alternatif quand tension et courant montent et
          descendent <b>parfaitement en même temps</b>. Dès qu'ils se décalent, la même multiplication donne des
          volt-ampères (VA), pas des watts : la ligne est autant chargée, mais la puissance réellement livrée est plus
          faible.
        </p>
        <ul>
          <li>
            <b>Puissance active</b> (MW) : celle qui fait tourner les moteurs et chauffe les bouilloires.
          </li>
          <li>
            <b>Puissance réactive</b> (MVAr) : l'énergie qui fait des allers-retours sur le réseau à chaque cycle, sans
            être consommée.
          </li>
          <li>
            <b>Puissance apparente</b> (MVA) : ce que la ligne transporte vraiment, et donc ce qui la remplit. Le rapport
            MW/MVA est le <b>facteur de puissance</b> (cos φ).
          </li>
        </ul>
        <PhaseWidget />
        <p>
          La réactive a un rôle physique précis : elle tient la <b>tension</b>, et localement. Power 101 le formule ainsi :
          un équipement qui fournit de la réactive pousse la tension locale vers le haut, un équipement qui en absorbe la
          tire vers le bas. Contrairement à l'énergie, la réactive ne voyage pas bien : elle doit être produite près de là
          où on en a besoin.
        </p>
        <Related slug="ancillary-services">
          C'est la raison d'être d'un des ancillary services : NESO paie des unités pour fournir ou absorber de la
          réactive et tenir la tension. Sa page détaille comment c'est acheté et payé.
        </Related>
        <Real lang={lang} />

        <h2>Fait n° 3 : l'électricité est un processus, pas une substance</h2>
        <p>
          Un générateur ne produit du courant que tant que quelque chose fait tourner un aimant devant une bobine (ou, pour
          le solaire, tant que la lumière frappe le panneau). Dès que ça s'arrête, le courant s'arrête : il ne reste rien
          à stocker.
        </p>
        <p>
          C'est la racine physique de la contrainte « aucun tampon » : ce n'est pas que stocker l'électricité soit cher ou
          inefficace, c'est qu'à l'échelle du réseau il n'y a structurellement rien entre la production et la
          consommation.
        </p>
        <Related slug="power-is-different">
          La conséquence économique de ce fait physique : pas de cuve, donc l'offre doit égaler la demande à chaque
          instant, et le prix encaisse les chocs. L'exemple de la Californie en 2000–2001 y est raconté.
        </Related>
        <Facts lang={lang} />
        <Sources items={SOURCES} />
      </>
    );
  }
  return (
    <>
      <h2>Fact 1: losses grow with the square of the current</h2>
      <p>
        Power carried equals voltage × current (P = V × I). But a cable has a resistance R, and the heat it gives off is{" "}
        <b>R × I²</b>. Double the current and losses quadruple. Instead, you can send the same power at twice the voltage
        and half the current: losses fall to a quarter.
      </p>
      <p>
        That's the whole reason transmission runs at hundreds of kV while a socket runs at 230 V: minimise the current, and
        so the losses, over long distances. As Power 101 puts it: sending the same power at a higher voltage means lower
        current, and lower current means dramatically lower loss. Losses never vanish: in the US, transmission and
        distribution losses run near 5.9%, according to Power 101.
      </p>
      <LossesWidget />
      <p>In GB, the voltage ladder looks like this:</p>
      <VoltageLadder lang={lang} />
      <Related slug="transmission">
        Transmission is this 400 and 275 kV network and its owner, National Grid ET. Its page covers who runs it and how
        it's paid.
      </Related>

      <h2>Fact 2: V × I isn't always watts</h2>
      <p>
        V × I gives "real" watts on DC, or on AC when voltage and current rise and fall <b>perfectly in step</b>. As soon as
        they drift apart, the same multiplication gives volt-amps (VA), not watts: the line is just as loaded, but the power
        actually delivered is lower.
      </p>
      <ul>
        <li>
          <b>Active power</b> (MW): what turns motors and heats kettles.
        </li>
        <li>
          <b>Reactive power</b> (MVAr): energy that sloshes back and forth on the network every cycle without being
          consumed.
        </li>
        <li>
          <b>Apparent power</b> (MVA): what the line really carries, and so what fills it up. The MW/MVA ratio is the{" "}
          <b>power factor</b> (cos φ).
        </li>
      </ul>
      <PhaseWidget />
      <p>
        Reactive power has a precise physical job: it holds <b>voltage</b> up, and locally. Power 101 puts it this way:
        equipment that supplies reactive power pushes local voltage up; equipment that absorbs it pulls voltage down. Unlike
        energy, reactive power doesn't travel well: it has to be produced close to where it's needed.
      </p>
      <Related slug="ancillary-services">
        That's why one of the ancillary services exists: NESO pays units to supply or absorb reactive power and hold
        voltage. Its page covers how it's bought and paid for.
      </Related>
      <Real lang={lang} />

      <h2>Fact 3: electricity is a process, not a substance</h2>
      <p>
        A generator only produces current while something is actively spinning a magnet past a coil (or, for solar, while
        light hits the panel). The instant that stops, the current stops: there's nothing left over to store.
      </p>
      <p>
        That's the physical root of the "no buffer" constraint: it isn't that storing electricity is expensive or
        inefficient, it's that at grid scale there's structurally nothing sitting between generation and consumption.
      </p>
      <Related slug="power-is-different">
        The economic consequence of this physical fact: no tank, so supply must equal demand at every instant, and the price
        absorbs the shocks. The California 2000–2001 case is told there.
      </Related>
      <Facts lang={lang} />
      <Sources items={SOURCES} />
    </>
  );
}

export const physics: NotionContent = {
  slug: "physics",
  minutes: 10,
  lede: {
    en: "Three physical facts shape the market: losses grow with the square of the current, volts × amps only gives real watts when they move in step, and electricity is a process, not a stock.",
    fr: "Trois faits physiques façonnent le marché : les pertes suivent le carré du courant, volts × ampères ne donne des watts réels que s'ils sont en phase, et l'électricité est un processus, pas un stock.",
  },
  prereqs: ["power-is-different"],
  Simple,
  Detailed,
  pitfalls: [
    {
      myth: { en: "“High voltage is a necessary evil.”", fr: "« La haute tension, c'est un mal nécessaire. »" },
      truth: {
        en: "It's what makes moving power cheap: for the same power, losses fall with the square of the voltage.",
        fr: "C'est ce qui rend le transport bon marché : à puissance égale, les pertes baissent avec le carré de la tension.",
      },
    },
    {
      myth: { en: "“MVA and MW are the same thing.”", fr: "« MVA et MW, c'est pareil. »" },
      truth: {
        en: "Only when voltage and current are in phase. Otherwise the line carries MVA but delivers fewer MW.",
        fr: "Seulement quand tension et courant sont en phase. Sinon, la ligne transporte des MVA mais livre moins de MW.",
      },
    },
    {
      myth: { en: "“Reactive power is wasted energy.”", fr: "« La puissance réactive, c'est de l'énergie perdue. »" },
      truth: {
        en: "It isn't consumed: it goes back and forth. But it takes up line capacity, and it's what holds voltage up locally.",
        fr: "Elle n'est pas consommée : elle fait des allers-retours. Mais elle occupe la ligne, et c'est elle qui tient la tension localement.",
      },
    },
  ],
  quiz: [
    {
      q: {
        en: "You send the same power at twice the voltage. What happens to the losses?",
        fr: "Tu envoies la même puissance à une tension deux fois plus haute. Que deviennent les pertes ?",
      },
      a: {
        en: "The current halves, so the losses (R × I²) fall to a quarter.",
        fr: "Le courant est divisé par deux, donc les pertes (R × I²) tombent au quart.",
      },
    },
    {
      q: {
        en: "A line carries 100 MVA with a power factor of 0.8. How many MW does it deliver, and how many MVAr flow?",
        fr: "Une ligne transporte 100 MVA avec un facteur de puissance de 0,8. Combien de MW livre-t-elle, et combien de MVAr circulent ?",
      },
      a: {
        en: "80 MW (100 × 0.8) and 60 MVAr (since 80² + 60² = 100²).",
        fr: "80 MW (100 × 0,8) et 60 MVAr (puisque 80² + 60² = 100²).",
      },
    },
    {
      q: {
        en: "Why must reactive power be produced close to where it's needed, unlike energy?",
        fr: "Pourquoi la réactive doit-elle être produite près de là où on en a besoin, contrairement à l'énergie ?",
      },
      a: {
        en: "Because it doesn't travel well over the network: its job is to hold local voltage, so it has to come from nearby equipment.",
        fr: "Parce qu'elle voyage mal sur le réseau : son rôle est de tenir la tension locale, donc elle doit venir d'équipements proches.",
      },
    },
  ],
};
