import { SCHEDULE_WINDOWS, ENABLE_ACK_BUTTON } from './config.js';

function isHourInWindow(hour, startHour, endHour) {
  if (startHour < endHour) {
    return hour >= startHour && hour < endHour;
  }
  return hour >= startHour || hour < endHour;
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
    isHourInWindow(timeInfo.hour24, win.startHour, win.endHour)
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

  // Ha engedélyezve van a gomb és ma már megnyomták ebben az ablakban
  if (match.canAcknowledge && isWindowAcknowledged(timeInfo.dateKey, match.id)) {
    return {
      id: `${match.id}_acked`,
      theme: "theme-wait",
      icon: "pillCheck",
      headline: "GYÓGYSZER BEVÉVE",
      subtext: "Mára már nincs több teendőd.",
      showAckButton: false
    };
  }

  return {
    ...match,
    showAckButton: Boolean(ENABLE_ACK_BUTTON && match.canAcknowledge)
  };
}