// Shared source links for the BM chapter.
import type { SourceLink } from "../components/blocks";

export const SRC = {
  sectionQ: {
    label: "Elexon, BSC Section Q: Balancing Mechanism Activities",
    url: "https://bscdocs.elexon.co.uk/bsc/bsc-section-q-balancing-mechanism-activities",
  },
  sectionK: {
    label: "Elexon, BSC Section K: registration of Metering Systems and BM Units",
    url: "https://bscdocs.elexon.co.uk/bsc/bsc-section-k-classification-and-registration-of-metering-systems-and-bm-units",
  },
  elexonBm: { label: "Elexon, The Balancing Mechanism", url: "https://www.elexon.co.uk/bsc/about/balancing-mechanism/" },
  insights: { label: "Elexon Insights (BMRS): FPN, BOD, BOAs and MEL per BMU", url: "https://bmrs.elexon.co.uk/" },
  skip: { label: "NESO, Skip rates (incl. GC0166: MDO, MDB, FSoE)", url: "https://www.neso.energy/industry-information/balancing-services/skip-rates" },
  battery: { label: "NESO, Battery storage", url: "https://www.neso.energy/industry-information/balancing-services/battery-storage" },
} satisfies Record<string, SourceLink>;
