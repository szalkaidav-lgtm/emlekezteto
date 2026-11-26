import { HOURLY_WAIT_COLORS } from './config.js';

const ICONS = {
  moon: `
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
    </svg>`,
  rest: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>`,
  pillCheck: `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>`
};

export class UIRenderer {
  constructor(onAcknowledge) {
    this.dayEl = document.getElementById("nap-kiiras");
    this.timeEl = document.getElementById("ido-kiiras");
    this.iconEl = document.getElementById("ikon-kiiras");
    this.headlineEl = document.getElementById("uzenet-focim");
    this.subtextEl = document.getElementById("uzenet-alcim");
    this.ackBtnEl = document.getElementById("nyugtazo-gomb");
    this.lastRenderKey = "";

    this.ackBtnEl.addEventListener("click", () => {
      if (typeof onAcknowledge === "function") {
        onAcknowledge();
      }
    });
  }

  render(timeInfo, scheduleState) {
    const renderKey = `${timeInfo.dateKey}-${timeInfo.hour24}-${timeInfo.halfHourSlot}-${scheduleState.id}-${scheduleState.showAckButton}`;
    if (this.lastRenderKey === renderKey) return;
    this.lastRenderKey = renderKey;

    this.dayEl.textContent = timeInfo.dayName;
    this.timeEl.textContent = timeInfo.formattedTime;
    this.iconEl.innerHTML = ICONS[scheduleState.icon] || ICONS.rest;
    this.headlineEl.textContent = scheduleState.headline;
    this.subtextEl.textContent = scheduleState.subtext;

    this.ackBtnEl.classList.toggle("rejtett", !scheduleState.showAckButton);
    document.body.className = scheduleState.theme;

    // Óránkénti színárnyalat alkalmazása a várakozási időszakokban
    const hourlyBg = HOURLY_WAIT_COLORS[timeInfo.hour24];
    if (scheduleState.theme === "theme-wait" && hourlyBg) {
      document.body.style.backgroundColor = hourlyBg;
    } else {
      // Zöld gyógyszeridőnél és éjszakánál visszaadja az irányítást a themes.css-nek
      document.body.style.backgroundColor = "";
    }
  }
}