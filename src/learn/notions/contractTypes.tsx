/* eslint-disable react/only-export-components -- content module: exports one data object whose fields are its page components */
import { Analogy, Fact, KeyIdea, NL, RealWorld, Related, Sources, Warning, type SourceLink } from "../components/blocks";
import { ContractWidget } from "../widgets/ContractWidget";
import type { Lang } from "../prefs";
import type { NotionContent } from "./types";

const SOURCES: SourceLink[] = [
  { label: "ICE, UK Base Electricity Futures (contract specs, cleared at ICE Clear Europe)", url: "https://www.ice.com/products/27996665/UK-Base-Electricity-Futures" },
  { label: "GOV.UK, Contracts for Difference", url: "https://www.gov.uk/government/collections/contracts-for-difference" },
  { label: "GOV.UK, Electricity Market Reform: Capacity Market", url: "https://www.gov.uk/government/collections/electricity-market-reform-capacity-market" },
  { label: "Ofgem, Renewables Obligation (RO)", url: "https://www.ofgem.gov.uk/environmental-and-social-schemes/renewables-obligation-ro" },
];

type Cell = [string, string];
function Table({ lang, head, rows }: { lang: Lang; head: Cell[]; rows: Cell[][] }) {
  const i = lang === "fr" ? 1 : 0;
  return (
    <div className="lr-table-wrap">
      <table className="lr-table">
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h[0]}>{h[i]}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0][0]}>
              {r.map((c, k) => (
                <td key={k}>{k === 0 ? <b>{c[i]}</b> : c[i]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const FOUR: Cell[][] = [
  [["Price", "Prix"], ["Fixed, indexed to a market price, with a floor or a cap, or a difference against a strike", "Fixe, indexé sur un prix de marché, avec un plancher ou un plafond, ou une différence par rapport à un strike"]],
  [["Volume", "Volume"], ["A fixed block (baseload, peak), a shape, whatever the asset produces, or a band with a minimum and a maximum", "Un bloc fixe (baseload, peak), une forme, tout ce que l'actif produit, ou une fourchette avec un minimum et un maximum"]],
  [["Settlement", "Règlement"], ["Physical (the MWh is notified to Elexon and delivered) or financial (only cash changes hands)", "Physique (le MWh est notifié à Elexon et livré) ou financier (seul du cash change de main)"]],
  [["Counterparty and venue", "Contrepartie et lieu"], ["Bilateral OTC, an exchange with a clearing house, the State (LCCC) or NESO", "OTC bilatéral, un exchange avec chambre de compensation, l'État (LCCC) ou NESO"]],
];

const MARKET: Cell[][] = [
  [["Spot (day-ahead, intraday)", "Spot (day-ahead, intraday)"], ["Price for tomorrow or the next hours", "Le prix de demain ou des prochaines heures"], ["Exchange auctions and continuous, or OTC", "Enchères et continu sur exchange, ou OTC"], ["Physical", "Physique"]],
  [["Forward", "Forward"], ["Price and volume for a future period, possibly a bespoke shape", "Prix et volume pour une période future, éventuellement une forme sur mesure"], ["OTC, through brokers", "OTC, via des brokers"], ["Physical, notified to Elexon", "Physique, notifié à Elexon"]],
  [["Future", "Future"], ["Same idea, standardised: baseload or peak, by month, quarter or season", "Même idée, standardisée : baseload ou peak, par mois, trimestre ou saison"], ["Exchange (ICE for GB), cleared", "Exchange (ICE pour la GB), compensé"], ["Through the clearing house, with daily margins", "Via la chambre de compensation, avec appels de marge"]],
];

const DERIV: Cell[][] = [
  [["Swap (fixed-for-floating)", "Swap (fixe contre variable)"], ["One side pays a fixed price, the other a market index, on a notional volume. Only the difference is paid.", "Une partie paie un prix fixe, l'autre un indice de marché, sur un volume notionnel. Seule la différence est payée."]],
  [["Call / put option", "Option call / put"], ["The right, not the obligation, to buy (call) or sell (put) at a set price, against a premium paid upfront.", "Le droit, pas l'obligation, d'acheter (call) ou de vendre (put) à un prix fixé, contre une prime payée d'avance."]],
  [["Cap, floor, collar", "Cap, floor, collar"], ["A cap protects a buyer against high prices (a strip of calls), a floor protects a seller against low prices (a strip of puts), a collar combines both.", "Un cap protège un acheteur contre les prix hauts (une série de calls), un floor protège un vendeur contre les prix bas (une série de puts), un collar combine les deux."]],
  [["Spread option, tolling", "Spread option, tolling"], ["An option on the gap between two prices, typically power minus gas and carbon (the spark spread). A tolling agreement rents a gas plant: the toller pays a capacity fee, brings the gas and takes the power.", "Une option sur l'écart entre deux prix, typiquement électricité moins gaz et carbone (le spark spread). Un contrat de tolling loue une centrale gaz : le toller paie une redevance de capacité, apporte le gaz et récupère l'électricité."]],
];

const PPA: Cell[][] = [
  [["Physical vs virtual", "Physique ou virtuel"], ["A physical PPA delivers the MWh (in GB, notified to Elexon). A virtual PPA leaves the generator selling on the market and only settles the difference with the buyer: economically, a swap.", "Un PPA physique livre les MWh (en GB, notifiés à Elexon). Un PPA virtuel laisse le producteur vendre sur le marché et ne règle que la différence avec l'acheteur : économiquement, un swap."]],
  [["Pay-as-produced", "Pay-as-produced"], ["The buyer takes every MWh produced, at the agreed price. In GB it is often notified with an MVRN, a share of the BMU's metered output.", "L'acheteur prend chaque MWh produit, au prix convenu. En GB, il est souvent notifié par MVRN, une part de la production mesurée du BMU."]],
  [["Baseload or shaped", "Baseload ou profilé"], ["The seller commits to a flat (or shaped) volume. When the asset produces less, the seller buys the gap on the market: that is firming, and its cost is priced into the PPA.", "Le vendeur s'engage sur un volume plat (ou profilé). Quand l'actif produit moins, il achète l'écart sur le marché : c'est le firming, et son coût est intégré au prix du PPA."]],
  [["Sleeved", "Sleeved"], ["A supplier steps in between the generator and a corporate buyer: it takes the output, delivers it to the buyer's sites and handles balancing, for a fee.", "Un fournisseur s'intercale entre le producteur et l'acheteur corporate : il reçoit la production, la livre aux sites de l'acheteur et gère l'équilibrage, contre une commission."]],
  [["Hybrid", "Hybride"], ["One contract on several technologies (wind + solar, or renewables + battery) to deliver a smoother or firmer profile.", "Un seul contrat sur plusieurs technologies (éolien + solaire, ou renouvelable + batterie) pour livrer un profil plus lisse ou plus ferme."]],
  [["Route-to-market", "Route-to-market"], ["An aggregator or supplier buys the output, often at a market index minus a discount, sells it and handles the imbalance.", "Un agrégateur ou un fournisseur achète la production, souvent à un indice de marché moins une décote, la revend et gère l'imbalance."]],
];

const CLAUSES: Cell[][] = [
  [["Take-or-pay", "Take-or-pay"], ["The buyer pays for a minimum volume whether it takes it or not.", "L'acheteur paie un volume minimum, qu'il le prenne ou non."], ["Seller (guaranteed revenue)", "Vendeur (revenu garanti)"]],
  [["Take-and-pay", "Take-and-pay"], ["The buyer pays only for what it takes, with no minimum.", "L'acheteur ne paie que ce qu'il prend, sans minimum."], ["Buyer (flexibility)", "Acheteur (flexibilité)"]],
  [["Deliver-or-pay", "Deliver-or-pay"], ["The mirror image: the seller compensates the buyer if it fails to deliver the agreed volume.", "Le miroir : le vendeur dédommage l'acheteur s'il ne livre pas le volume convenu."], ["Buyer (security)", "Acheteur (sécurité)"]],
  [["Swing (min / max)", "Swing (min / max)"], ["The buyer can vary its offtake within a band, for example 80% to 120% of the contract volume.", "L'acheteur peut faire varier ses enlèvements dans une fourchette, par exemple 80 % à 120 % du volume contractuel."], ["Buyer, who pays for it in the price", "L'acheteur, qui la paie dans le prix"]],
  [["Make-up / carry-forward", "Make-up / carry-forward"], ["Make-up: volume paid but not taken under take-or-pay can be recovered later. Carry-forward: volume taken above the minimum counts towards future years.", "Make-up : le volume payé mais non pris en take-or-pay peut être récupéré plus tard. Carry-forward : le volume pris au-delà du minimum compte pour les années suivantes."], ["Buyer", "Acheteur"]],
];

const STATE: Cell[][] = [
  [["CfD", "CfD"], ["Two-way difference between a strike price and a reference price, per MWh generated, with the LCCC as counterparty.", "Différence dans les deux sens entre un strike et un prix de référence, par MWh produit, avec la LCCC comme contrepartie."]],
  [["Capacity agreement", "Contrat de capacité"], ["A payment in £/kW/year on de-rated capacity, won in T-4 or T-1 auctions, for being available when the system needs it. Up to 15 years for new build.", "Un paiement en £/kW/an sur la capacité dé-ratée, gagné aux enchères T-4 ou T-1, pour être disponible quand le système en a besoin. Jusqu'à 15 ans pour du neuf."]],
  [["Renewables Obligation (RO)", "Renewables Obligation (RO)"], ["Not a price contract: generators receive certificates (ROCs) that suppliers must present. Closed to new capacity, but still core revenue for older assets.", "Pas un contrat de prix : les producteurs reçoivent des certificats (ROC) que les fournisseurs doivent présenter. Fermé aux nouvelles capacités, mais encore un revenu central pour les actifs anciens."]],
  [["Balancing services", "Services d'équilibrage"], ["Contracts with NESO for frequency response, reserve or STOR: paid for availability, sometimes also for use.", "Des contrats avec NESO pour la réponse en fréquence, la réserve ou le STOR : payés pour la disponibilité, parfois aussi pour l'utilisation."]],
];

const RECAP: Cell[][] = [
  [["Merchant", "Merchant"], ["Market", "Marché"], ["What is produced", "Ce qui est produit"], ["Generator", "Producteur"], ["Generator", "Producteur"]],
  [["Forward / future", "Forward / future"], ["Fixed", "Fixe"], ["Fixed block", "Bloc fixe"], ["Hedged", "Couvert"], ["Seller", "Vendeur"]],
  [["Swap / virtual PPA", "Swap / PPA virtuel"], ["Fixed vs index", "Fixe contre indice"], ["Notional or produced", "Notionnel ou produit"], ["Counterparty", "Contrepartie"], ["Generator", "Producteur"]],
  [["Pay-as-produced PPA", "PPA pay-as-produced"], ["Fixed", "Fixe"], ["What is produced", "Ce qui est produit"], ["Buyer", "Acheteur"], ["Buyer", "Acheteur"]],
  [["Baseload PPA", "PPA baseload"], ["Fixed", "Fixe"], ["Fixed block", "Bloc fixe"], ["Hedged", "Couvert"], ["Seller (firming)", "Vendeur (firming)"]],
  [["CfD", "CfD"], ["Strike vs reference", "Strike contre référence"], ["What is produced", "Ce qui est produit"], ["LCCC", "LCCC"], ["Generator", "Producteur"]],
  [["Floor / cap", "Floor / cap"], ["Market, bounded", "Marché, borné"], ["Notional", "Notionnel"], ["Option seller, past the strike", "Vendeur de l'option, au-delà du strike"], ["Holder", "Détenteur"]],
  [["Take-or-pay", "Take-or-pay"], ["Fixed", "Fixe"], ["Minimum guaranteed", "Minimum garanti"], ["Hedged", "Couvert"], ["Buyer, below the minimum", "Acheteur, sous le minimum"]],
  [["Tolling", "Tolling"], ["Capacity fee", "Redevance de capacité"], ["Plant capacity", "Capacité de la centrale"], ["Toller (spark spread)", "Toller (spark spread)"], ["Toller", "Toller"]],
];

function Body({ lang }: { lang: Lang }) {
  const fr = lang === "fr";
  return (
    <>
      <p>
        {fr
          ? "Forward, future, swap, PPA, CfD, take-or-pay, tolling… Les noms changent, mais tous les contrats d'électricité répondent aux mêmes questions. Une fois qu'on sait les poser, chaque contrat se lit en une ligne : ce qu'il fixe, ce qu'il laisse flotter, et qui encaisse l'écart."
          : "Forward, future, swap, PPA, CfD, take-or-pay, tolling… The names change, but every power contract answers the same questions. Once you know how to ask them, each contract reads in one line: what it fixes, what it leaves floating, and who absorbs the gap."}
      </p>
      <Analogy>
        <p>
          {fr
            ? "Pense à un loyer. Un bail fixe le prix (le loyer), le volume (l'appartement entier, pas « les pièces que tu utilises »), la durée, et ce qui arrive si tu pars plus tôt. Un contrat d'électricité, c'est pareil, sauf que le produit varie toutes les demi-heures et que l'actif ne sait pas combien il produira."
            : "Think of a lease. It fixes the price (the rent), the volume (the whole flat, not \"the rooms you use\"), the term, and what happens if you leave early. A power contract is the same, except that the product changes every half-hour and the asset doesn't know how much it will produce."}
        </p>
      </Analogy>
      <h2>{fr ? "Les quatre questions d'un contrat" : "The four questions of a contract"}</h2>
      <Table lang={lang} head={[["Question", "Question"], ["The possible answers", "Les réponses possibles"]]} rows={FOUR} />
      <KeyIdea>
        <p>
          {fr ? (
            <>
              Un contrat ne supprime pas le risque, il le <b>déplace</b>. Le prix fixe protège le vendeur contre la baisse et
              prive l'acheteur de la baisse ; le volume « tel que produit » met le risque météo chez l'acheteur ; le volume
              ferme le laisse chez le vendeur, qui rachète son manque au prix du marché.
            </>
          ) : (
            <>
              A contract doesn't remove risk, it <b>moves</b> it. A fixed price protects the seller against falls and denies
              them to the buyer; an "as produced" volume puts the weather risk on the buyer; a firm volume leaves it with the
              seller, who buys back any shortfall at market price.
            </>
          )}
        </p>
      </KeyIdea>
      <ContractWidget />

      <h2>{fr ? "1. Les produits standard du marché" : "1. Standard market products"}</h2>
      <p>
        {fr ? (
          <>
            Ce sont les briques de base, traitées en détail dans la partie III (<NL slug="curve-market">la courbe</NL>,{" "}
            <NL slug="otc-vs-exchange">OTC vs exchange</NL>, <NL slug="spot-da-id">le spot</NL>). Ils fixent un prix pour un
            bloc de volume connu à l'avance.
          </>
        ) : (
          <>
            The basic building blocks, covered in detail in part III (<NL slug="curve-market">the curve</NL>,{" "}
            <NL slug="otc-vs-exchange">OTC vs exchange</NL>, <NL slug="spot-da-id">spot</NL>). They fix a price for a volume
            block known in advance.
          </>
        )}
      </p>
      <Table
        lang={lang}
        head={[["Contract", "Contrat"], ["What it fixes", "Ce qu'il fixe"], ["Where", "Où"], ["Settlement", "Règlement"]]}
        rows={MARKET}
      />
      <RealWorld title={fr ? "Le future GB de référence sur ICE" : "The reference GB future on ICE"}>
        <p>
          {fr
            ? "Le UK Base Electricity Future d'ICE livre 1 MW en continu sur toute la période : sa taille est 1 MW × nombre de jours × 24 heures (23 ou 25 les jours de changement d'heure). Il existe aussi en peak (7h–19h, du lundi au vendredi). Les deux se traitent jusqu'à 5 ans à l'avance et sont compensés par ICE Clear Europe."
            : "ICE's UK Base Electricity Future delivers 1 MW around the clock over the whole period: its size is 1 MW × number of days × 24 hours (23 or 25 on clock-change days). There is also a peak version (7am–7pm, Monday to Friday). Both trade up to 5 years ahead and are cleared by ICE Clear Europe."}
        </p>
      </RealWorld>

      <h2>{fr ? "2. Les dérivés : échanger un risque sans livrer" : "2. Derivatives: swapping a risk without delivering"}</h2>
      <Table lang={lang} head={[["Contract", "Contrat"], ["How it works", "Comment ça marche"]]} rows={DERIV} />
      <Related slug="gas-power-link">
        {fr
          ? "Le spark spread, sous-jacent des spread options et du tolling, vient du lien entre prix du gaz et prix de l'électricité."
          : "The spark spread, the underlying of spread options and tolling, comes from the link between gas and power prices."}
      </Related>

      <h2>{fr ? "3. Les contrats long terme d'un actif : la famille PPA" : "3. An asset's long-term contracts: the PPA family"}</h2>
      <p>
        {fr
          ? "Un PPA (Power Purchase Agreement) est un contrat long, souvent 10 à 20 ans, par lequel un acheteur s'engage à acheter la production d'un actif à un prix ou une formule convenus. Il donne au producteur la visibilité de revenus dont les banques ont besoin pour financer le projet. Les variantes jouent sur deux leviers : physique ou financier, et quel volume."
          : "A PPA (Power Purchase Agreement) is a long contract, often 10 to 20 years, in which a buyer commits to buy an asset's output at an agreed price or formula. It gives the generator the revenue visibility banks need to finance the project. The variants play on two levers: physical or financial, and which volume."}
      </p>
      <Table lang={lang} head={[["Variant", "Variante"], ["What it means", "Ce que ça veut dire"]]} rows={PPA} />
      <Related slug="ppa">
        {fr ? "La page PPA détaille la mécanique de swap, les PPA virtuels et pourquoi les corporates en signent." : "The PPA page details the swap mechanics, virtual PPAs and why corporates sign them."}
      </Related>
      <Related slug="capture-price">
        {fr
          ? "Un PPA pay-as-produced se price au baseload multiplié par le capture rate attendu : le profil de l'actif vaut moins qu'un bloc plat."
          : "A pay-as-produced PPA is priced at baseload times the expected capture rate: the asset's profile is worth less than a flat block."}
      </Related>

      <h2>{fr ? "4. Les clauses de volume : qui paie quand on ne prend pas" : "4. Volume clauses: who pays when you don't take"}</h2>
      <p>
        {fr
          ? "Ces clauses viennent surtout des contrats gaz et GNL long terme, et se retrouvent dans des contrats d'électricité dès qu'un acheteur s'engage sur des volumes. Elles répondent à une seule question : si l'acheteur prend moins (ou le vendeur livre moins) que prévu, qui paie ?"
          : "These clauses come mainly from long-term gas and LNG contracts, and show up in power contracts whenever a buyer commits to volumes. They answer one question: if the buyer takes less (or the seller delivers less) than agreed, who pays?"}
      </p>
      <Table
        lang={lang}
        head={[["Clause", "Clause"], ["What it says", "Ce qu'elle dit"], ["Who it protects", "Qui elle protège"]]}
        rows={CLAUSES}
      />
      <Warning title={fr ? "Take-or-pay ne veut pas dire « livré quand même »" : "Take-or-pay doesn't mean \"delivered anyway\""}>
        <p>
          {fr
            ? "En take-or-pay, le volume non pris n'est pas livré : l'acheteur paie pour de l'énergie qu'il ne reçoit pas. C'est différent d'un volume ferme (forward), où l'acheteur reçoit tout le bloc et peut revendre ce dont il n'a pas besoin, au prix du marché, avec un gain ou une perte."
            : "Under take-or-pay, volume not taken isn't delivered: the buyer pays for energy it doesn't receive. That differs from a firm volume (forward), where the buyer receives the whole block and can resell what it doesn't need, at market price, for a gain or a loss."}
        </p>
      </Warning>

      <h2>{fr ? "5. Les contrats avec l'État ou NESO" : "5. Contracts with the State or NESO"}</h2>
      <Table lang={lang} head={[["Contract", "Contrat"], ["What it pays", "Ce qu'il paie"]]} rows={STATE} />
      <Related slug="support-schemes">
        {fr ? "CfD, RO et REGO en détail, avec les règles sur les prix négatifs." : "CfD, RO and REGOs in detail, with the negative-price rules."}
      </Related>
      <Related slug="capacity-market">
        {fr ? "Comment se déroulent les enchères T-4 et T-1, et pourquoi les batteries courtes sont dé-ratées." : "How the T-4 and T-1 auctions run, and why short batteries are de-rated."}
      </Related>

      <h2>{fr ? "Le récap en un tableau" : "The recap in one table"}</h2>
      <Table
        lang={lang}
        head={[
          ["Contract", "Contrat"],
          ["Price", "Prix"],
          ["Volume", "Volume"],
          ["Price risk", "Risque prix"],
          ["Volume risk", "Risque volume"],
        ]}
        rows={RECAP}
      />

      <Fact title={fr ? "Le RO est fermé depuis 2017" : "The RO has been closed since 2017"}>
        <p>
          {fr
            ? "Selon Ofgem, la Renewables Obligation est fermée à toute nouvelle capacité de production depuis le 1er avril 2017. Les parcs accrédités avant continuent de recevoir des ROC : c'est pour ça qu'un vieil éolien et un éolien récent sous CfD n'ont pas du tout les mêmes revenus, ni les mêmes bids dans le BM."
            : "According to Ofgem, the Renewables Obligation closed to all new generating capacity on 1 April 2017. Farms accredited before keep receiving ROCs: that's why an older wind farm and a recent CfD one have very different revenues, and very different bids in the BM."}
        </p>
      </Fact>
      <Fact title={fr ? "Un PPA virtuel, c'est un swap" : "A virtual PPA is a swap"}>
        <p>
          {fr
            ? "Dans un PPA virtuel, aucun électron ne change de main entre les deux parties : le producteur vend sur son marché, et les deux règlent la différence entre le prix fixe et le prix de marché. C'est exactement la mécanique d'un swap fixe contre variable, ce qui permet à un acheteur à Londres de signer avec un parc au Portugal."
            : "In a virtual PPA, no electron changes hands between the two parties: the generator sells on its market, and both settle the difference between the fixed price and the market price. That's exactly the mechanics of a fixed-for-floating swap, which is how a buyer in London can sign with a farm in Portugal."}
        </p>
      </Fact>
      <Sources items={SOURCES} />
    </>
  );
}

export const contractTypes: NotionContent = {
  slug: "contract-types",
  minutes: 12,
  lede: {
    en: "Every power contract answers four questions: which price, which volume, physical or financial, and with whom. A contract never removes risk: it moves it to the other side.",
    fr: "Tout contrat d'électricité répond à quatre questions : quel prix, quel volume, physique ou financier, et avec qui. Un contrat ne supprime jamais le risque : il le déplace vers l'autre partie.",
  },
  prereqs: ["setting-the-price", "efa-day"],
  Body,
  pitfalls: [
    {
      myth: { en: "\"A fixed-price PPA removes all risk for the generator.\"", fr: "« Un PPA à prix fixe supprime tout risque pour le producteur. »" },
      truth: {
        en: "Only the price is fixed. On a baseload PPA the generator still buys its shortfall at market price, often when power is expensive.",
        fr: "Seul le prix est fixé. Sur un PPA baseload, le producteur rachète encore son manque au prix du marché, souvent quand l'électricité est chère.",
      },
    },
    {
      myth: { en: "\"Take-or-pay and a firm forward are the same thing.\"", fr: "« Take-or-pay et forward ferme, c'est pareil. »" },
      truth: {
        en: "Under take-or-pay the unused volume is paid but not delivered. Under a firm forward it is delivered and the buyer can resell it.",
        fr: "En take-or-pay, le volume non utilisé est payé mais pas livré. Avec un forward ferme, il est livré et l'acheteur peut le revendre.",
      },
    },
    {
      myth: { en: "\"A CfD guarantees the strike price on every MWh.\"", fr: "« Un CfD garantit le strike sur chaque MWh. »" },
      truth: {
        en: "It pays the difference against a reference price, not against what the asset actually earned, and payments can stop during negative prices.",
        fr: "Il paie la différence avec un prix de référence, pas avec ce que l'actif a réellement touché, et les paiements peuvent s'arrêter en période de prix négatifs.",
      },
    },
  ],
  quiz: [
    {
      q: {
        en: "A wind farm signed a baseload PPA. A windless week coincides with high prices. What happens?",
        fr: "Un parc éolien a signé un PPA baseload. Une semaine sans vent coïncide avec des prix élevés. Que se passe-t-il ?",
      },
      a: {
        en: "It must still deliver the block, so it buys the missing MWh on the market at high prices: the firming cost.",
        fr: "Il doit quand même livrer le bloc, donc il achète les MWh manquants sur le marché à prix élevé : c'est le coût du firming.",
      },
    },
    {
      q: {
        en: "A site has a 1,000 MWh take-or-pay at 80% and only needs 600 MWh. How much does it pay for?",
        fr: "Un site a un take-or-pay de 1 000 MWh à 80 % et n'a besoin que de 600 MWh. Combien paie-t-il ?",
      },
      a: {
        en: "800 MWh: 200 MWh are paid for without being taken (unless make-up rights let it recover them later).",
        fr: "800 MWh : 200 MWh sont payés sans être pris (sauf si un droit de make-up lui permet de les récupérer plus tard).",
      },
    },
    {
      q: { en: "Which contract turns power minus gas into a product you can buy?", fr: "Quel contrat transforme « électricité moins gaz » en produit achetable ?" },
      a: {
        en: "A spark spread option, or a tolling agreement, which rents the plant that does the conversion.",
        fr: "Une option sur spark spread, ou un contrat de tolling, qui loue la centrale qui fait la conversion.",
      },
    },
  ],
};
