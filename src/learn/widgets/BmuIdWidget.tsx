import { useState } from "react";
import { useT, type L } from "../prefs";

interface Kind {
  prefix: string;
  type: L;
  settlement: L;
  who: L;
  example: L;
}

// Longest prefixes first so "2__" and "V__" are tested before shorter ones.
const KINDS: Kind[] = [
  {
    prefix: "2__",
    type: { en: "Supplier BMU (one base BMU per GSP Group, plus optional additional ones)", fr: "BMU fournisseur (un BMU de base par GSP Group, plus des BMU additionnels possibles)" },
    settlement: { en: "SVA", fr: "SVA" },
    who: { en: "The supplier", fr: "Le fournisseur" },
    example: { en: "Small solar sites settled through the supplier that buys their output", fr: "Petits sites solaires réglés via le fournisseur qui achète leur production" },
  },
  {
    prefix: "V__",
    type: { en: "Secondary BMU of a Virtual Lead Party", fr: "Secondary BMU d'un Virtual Lead Party" },
    settlement: { en: "Secondary: only the deviations it delivers", fr: "Secondary : seulement les écarts qu'il livre" },
    who: { en: "A Virtual Lead Party (often an aggregator)", fr: "Un Virtual Lead Party (souvent un agrégateur)" },
    example: { en: "A portfolio of flexible sites offered to NESO", fr: "Un portefeuille de sites flexibles proposé à NESO" },
  },
  {
    prefix: "T_",
    type: { en: "Directly connected to the transmission network", fr: "Raccordé directement au réseau de transport" },
    settlement: { en: "CVA", fr: "CVA" },
    who: { en: "The generator (or storage owner)", fr: "Le producteur (ou le propriétaire du stockage)" },
    example: { en: "A large CCGT, offshore wind farm or big battery", fr: "Une grosse CCGT, un parc offshore ou une grosse batterie" },
  },
  {
    prefix: "E_",
    type: { en: "Embedded (distribution-connected) but registered in CVA", fr: "Raccordé en distribution (embedded) mais enregistré en CVA" },
    settlement: { en: "CVA", fr: "CVA" },
    who: { en: "The generator (or storage owner)", fr: "Le producteur (ou le propriétaire du stockage)" },
    example: { en: "A larger embedded wind farm or battery", fr: "Un parc éolien ou une batterie embedded de bonne taille" },
  },
  {
    prefix: "I_",
    type: { en: "Interconnector BMU", fr: "BMU d'interconnexion" },
    settlement: { en: "CVA", fr: "CVA" },
    who: { en: "The interconnector users", fr: "Les utilisateurs de l'interconnexion" },
    example: { en: "A GB to continent link", fr: "Une liaison GB vers le continent" },
  },
];

const EXAMPLES = ["T_TEBWS-1", "2__DRWED001", "E_XXXXX-1", "I_XXXXX", "V__XXXXX001"];

export function BmuIdWidget() {
  const t = useT();
  const [id, setId] = useState("T_TEBWS-1");
  const clean = id.trim().toUpperCase();
  const kind = KINDS.find((k) => clean.startsWith(k.prefix));
  const nesoId = kind && (kind.prefix === "T_" || kind.prefix === "E_") ? clean.slice(kind.prefix.length) : null;

  return (
    <figure className="lr-widget">
      <div className="lr-widget-title">{t({ en: "Read a BMU name", fr: "Lire un nom de BMU" })}</div>
      <p className="lr-widget-desc">
        {t({
          en: "The prefix of a BMU ID tells you how the unit is connected and settled. Pick an example or type an ID you saw on Elexon Insights.",
          fr: "Le préfixe d'un identifiant de BMU dit comment l'unité est raccordée et réglée. Choisis un exemple ou tape un identifiant vu sur Elexon Insights.",
        })}
      </p>
      <div className="lr-chips">
        {EXAMPLES.map((e) => (
          <button key={e} className={e === clean ? "lr-chip lr-chip-on lr-mono" : "lr-chip lr-mono"} onClick={() => setId(e)}>
            {e}
          </button>
        ))}
      </div>
      <input className="lr-text-input lr-mono" value={id} onChange={(e) => setId(e.target.value)} aria-label="BMU ID" spellCheck={false} />
      {kind ? (
        <div className="lr-id-card">
          <div>
            <span className="lr-id-prefix lr-mono">{kind.prefix}</span>
            <span className="lr-id-rest lr-mono">{clean.slice(kind.prefix.length)}</span>
          </div>
          <dl>
            <dt>{t({ en: "Type", fr: "Type" })}</dt>
            <dd>{t(kind.type)}</dd>
            <dt>{t({ en: "Settlement", fr: "Règlement" })}</dt>
            <dd>{t(kind.settlement)}</dd>
            <dt>{t({ en: "Registered by", fr: "Enregistré par" })}</dt>
            <dd>{t(kind.who)}</dd>
            <dt>{t({ en: "Typical asset", fr: "Actif typique" })}</dt>
            <dd>{t(kind.example)}</dd>
            {nesoId && (
              <>
                <dt>{t({ en: "NESO usually shows it as", fr: "NESO l'affiche en général comme" })}</dt>
                <dd className="lr-mono">{nesoId}</dd>
              </>
            )}
          </dl>
        </div>
      ) : (
        <p className="lr-widget-alert">
          {t({
            en: "Unknown prefix. Try T_, E_, 2__, I_ or V__ (NESO's own lists often drop the T_ or E_).",
            fr: "Préfixe inconnu. Essaie T_, E_, 2__, I_ ou V__ (les listes de NESO enlèvent souvent le T_ ou le E_).",
          })}
        </p>
      )}
      <figcaption className="lr-widget-note">
        {t({
          en: "The XXXXX examples are placeholders, not real units. A suffix like -1, -2 often marks separate parts of one site, each with its own FPN and BOAs.",
          fr: "Les exemples XXXXX sont des gabarits, pas de vraies unités. Un suffixe -1, -2 marque souvent des parties distinctes d'un même site, chacune avec son FPN et ses BOA.",
        })}
      </figcaption>
    </figure>
  );
}
