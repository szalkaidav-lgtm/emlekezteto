import { SCHEDULE_WINDOWS, ENABLE_ACK_BUTTON } from './config.js';

function parseTimeToMinutes(timeValue) {
  if (typeof timeValue === "number") {
    return Math.round(timeValue * 60);
  }
  const [hStr, mStr = "0"] = String(timeValue).split(":");
  return Number(hStr) * 60 + Number(mStr);
}

function isTimeInWindow(totalMinutes, startStr, endStr) {
  const startMin = parseTimeToMinutes(startStr);
  const endMin = parseTimeToMinutes(endStr);

  if (startMin < endMin) {
    return totalMinutes >= startMin && totalMinutes < endMin;
  }
  // Éjfélen átnyúló ablak (pl. 20:00 -> 04:00)
  return totalMinutes >= startMin || totalMinutes < endMin;
}

function getAckStorageKey(dateKey, windowId) {
  return `med_ack_${dateKey}_${windowId}`;
}

export function markWindowAsAcknowledged(dateKey, windowId) {
  try {
    localStorage.setItem(getAckStorageKey(dateKey, windowId), "true");
  } catch (e) {
    console.warn("Nem menthető a nyugtázás:", e);
  }
}

function isWindowAcknowledged(dateKey, windowId) {
  if (!ENABLE_ACK_BUTTON) return false;
  try {
    return localStorage.getItem(getAckStorageKey(dateKey, windowId)) === "true";
  } catch {
    return false;
  }
}

export function getCurrentScheduleState(timeInfo) {
  const match = SCHEDULE_WINDOWS.find(win =>
    isTimeInWindow(timeInfo.totalMinutes, win.start, win.end)
  );

  if (!match) {
    return {
      id: "fallback",
      theme: "theme-wait",
      icon: "rest",
      headline: "MOST NINCS GYÓGYSZER",
      subtext: "Minden rendben van.",
      showAckButton: false
    };
  }

  if (match.canAcknowledge && isWindowAcknowledged(timeInfo.dateKey, match.id)) {
    return {
      id: `${match.id}_acked`,
      theme: "theme-wait",
      icon: "pillCheck",
      headline: "GYÓGYSZER BEVÉVE",
      subtext: "Ebben az idősávban már nincs több teendőd.",
      showAckButton: false
    };
  }

  return {
    ...match,
    showAckButton: Boolean(ENABLE_ACK_BUTTON && match.canAcknowledge)
  };
}