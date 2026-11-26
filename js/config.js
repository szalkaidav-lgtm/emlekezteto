export const DAYS_HU = [
  "Vasárnap", "Hétfő", "Kedd", "Szerda", "Csütörtök", "Péntek", "Szombat"
];

/**
 * Ha TRUE-ra állítod, megjelenik egy "MÁR BEVETTEM" gomb a zöld idősávban.
 * Alapértelmezetten FALSE: a rekeszes adagoló miatt biztonságosabb érintés nélkül.
 */
export const ENABLE_ACK_BUTTON = true;

/**
 * Egyéni napirendhez igazított napszakok (4 órás kelés, 20 órás lefekvés).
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
 * Gyógyszer-időablakok (1 adag reggeli gyógyszerre szabva).
 * Ha később kell déli vagy esti gyógyszerablak is, csak újabb objektumot kell beszúrni.
 */
export const SCHEDULE_WINDOWS = [
  {
    id: "ejszaka",
    startHour: 20,
    endHour: 4,
    theme: "theme-night",
    icon: "moon",
    headline: "ALUDJ NYUGODTAN",
    subtext: "Éjszaka van, mindenki alszik."
  },
  {
    id: "kora_reggel",
    startHour: 4,
    endHour: 7,
    theme: "theme-wait",
    icon: "rest",
    headline: "JÓ REGGELT",
    subtext: "Most még nincs gyógyszer. Minden rendben van."
  },
  {
    id: "reggeli_gyogyszer",
    startHour: 7,
    endHour: 9,
    theme: "theme-meds",
    icon: "pillCheck",
    canAcknowledge: true,
    headline: "REGGELI GYÓGYSZER",
    subtext: "Nézd meg a rekeszt! Ha benne van, vedd be."
  },
  {
    id: "nappal",
    startHour: 9,
    endHour: 20,
    theme: "theme-wait",
    icon: "rest",
    headline: "MOST NINCS GYÓGYSZER",
    subtext: "Minden rendben van."
  }
];

export const REFRESH_INTERVAL_MS = 10000;

/**
 * TESZT ÜZEMMÓD BEÁLLÍTÁSA
 * Éles használatban a tablet számára mindkét érték legyen biztonságos:
 * enabled: false -> normál megnyitáskor nem látszik a tesztsáv.
 * allowUrlParam: true -> az "?teszt=1" URL paraméterrel bármikor előhívható teszteléshez.
 */
export const TEST_MODE = {
  enabled: false,
  allowUrlParam: true
};