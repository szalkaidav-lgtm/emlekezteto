export const DAYS_HU = [
  "Vasárnap", "Hétfő", "Kedd", "Szerda", "Csütörtök", "Péntek", "Szombat"
];

export const ENABLE_ACK_BUTTON = true;

export const TEST_MODE = {
  enabled: false,
  allowUrlParam: true
};

/**
 * Napszakok a felső órakijelzéshez (egész órában marad!).
 */
export const DAY_PERIODS = [
  { start: 0,  end: 4,  label: "ÉJSZAKA" },
  { start: 4,  end: 6,  label: "KORA REGGEL" },
  { start: 6,  end: 10, label: "REGGEL" },
  { start: 10, end: 12, label: "DÉLELŐTT" },
  { start: 12, end: 13, label: "DÉL" },
  { start: 13, end: 18, label: "DÉLUTÁN" },
  { start: 18, end: 20, label: "ESTE" },
  { start: 20, end: 24, label: "ÉJSZAKA" }
];

/**
 * Óránkénti háttérszín-árnyalatok a várakozási ("theme-wait") időszakokra.
 * Kora reggel és este sötétebb, nappal világosabb (a fehér szöveg végig jól olvasható marad).
 * A gyógyszeridő (zöld) és az éjszaka (fekete/borostyán) megtartja a saját kiemelt színét.
 */
export const HOURLY_WAIT_COLORS = {
  4:  "#132238", // Kora reggel - sötét mélykék
  5:  "#172a46",
  6:  "#1b3358",
  7:  "#1e40af", // (07:00-09:00 között a zöld gyógyszer-téma felülírja, ha az aktív)
  8:  "#1e40af",
  9:  "#1d4ed8", // Délelőtt - világosodik
  10: "#2563eb",
  11: "#2563eb",
  12: "#2b6cb0", // Dél - legvilágosabb nappali kék
  13: "#2563eb",
  14: "#2563eb",
  15: "#1d4ed8",
  16: "#1e40af", // Késő délután - kezd sötétedni
  17: "#1b3358",
  18: "#172a46", // Este - sötétebb kék
  19: "#132238"
};

/**
 * Üzenet-időablakok: már félórás ("ÓÓ:PP") pontossággal is megadhatók!
 * Fontos: A sávok érjenek össze hézagmentesen (pl. 06:30-ig -> 06:30-tól).
 */
export const SCHEDULE_WINDOWS = [
  {
    id: "ejszaka",
    start: "20:00",
    end: "04:00",
    theme: "theme-night",
    icon: "moon",
    headline: "ALUDJ NYUGODTAN",
    subtext: "Éjszaka van, mindenki alszik."
  },
  {
    id: "kora_reggel",
    start: "04:00",
    end: "06:30",
    theme: "theme-wait",
    icon: "rest",
    headline: "JÓ REGGELT",
    subtext: "Most még nincs gyógyszer. Minden rendben van."
  },
  {
    id: "reggel_elokeszites",
    start: "06:30",
    end: "07:00",
    theme: "theme-wait",
    icon: "rest",
    headline: "HAMAROSAN REGGELI",
    subtext: "Még egy kicsit várj a gyógyszerrel."
  },
  {
    id: "reggeli_gyogyszer",
    start: "07:00",
    end: "09:00",
    theme: "theme-meds",
    icon: "pillCheck",
    canAcknowledge: true,
    headline: "REGGELI GYÓGYSZER",
    subtext: "Nézd meg a rekeszt! Ha benne van, vedd be."
  },
/*  {
    id: "nappal",
    start: "09:00",
    end: "20:00",
    theme: "theme-wait",
    icon: "rest",
    headline: "MOST NINCS GYÓGYSZER",
    subtext: "Minden rendben van."
  }*/

  /* PÉLDA: Ha később déli gyógyszert is beállítanál, a fenti "nappal" helyett
     bontsd 3 részre így (a tesztelő azonnal követni fogja!): */
  {
    id: "delelott",
    start: "09:00",
    end: "12:00",
    theme: "theme-wait",
    icon: "rest",
    headline: "MOST NINCS GYÓGYSZER",
    subtext: "Minden rendben van."
  },
  {
    id: "deli_gyogyszer",
    start: "12:00",
    end: "13:30",
    theme: "theme-meds",
    icon: "pillCheck",
    canAcknowledge: true,
    headline: "DÉLI GYÓGYSZER",
    subtext: "Nézd meg a déli rekeszt! Ha benne van, vedd be."
  },
  {
    id: "delutan",
    start: "13:30",
    end: "20:00",
    theme: "theme-wait",
    icon: "rest",
    headline: "MOST NINCS GYÓGYSZER",
    subtext: "Minden rendben van."
  }
  /**/
];

export const REFRESH_INTERVAL_MS = 10000;
