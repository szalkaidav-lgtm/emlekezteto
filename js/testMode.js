import { TEST_MODE } from './config.js';

export function createTestController(onTimeChange) {
  const urlParams = new URLSearchParams(window.location.search);
  const activeByUrl = TEST_MODE.allowUrlParam && urlParams.get("teszt") === "1";
  const isEnabled = Boolean(TEST_MODE.enabled || activeByUrl);

  let simulatedDate = new Date();
  simulatedDate.setMinutes(simulatedDate.getMinutes() >= 30 ? 30 : 0, 0, 0);
  let autoPlayTimer = null;

  if (!isEnabled) {
    return {
      isActive: () => false,
      getSimulatedDate: () => new Date(),
      init: () => {}
    };
  }

  function stopAutoPlay(playBtn) {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
      if (playBtn) playBtn.textContent = "▶ 24 órás lejátszás";
    }
  }

  function clearAckStorage() {
    try {
      Object.keys(localStorage)
        .filter((k) => k.startsWith("med_ack_"))
        .forEach((k) => localStorage.removeItem(k));
    } catch (e) {
      console.warn("Nem sikerült törölni a nyugtázást:", e);
    }
  }

  function getHalfHourSlot(date) {
    return date.getHours() * 2 + (date.getMinutes() >= 30 ? 1 : 0);
  }

  function formatStatus(date) {
    const days = ["Vasárnap", "Hétfő", "Kedd", "Szerda", "Csütörtök", "Péntek", "Szombat"];
    const h = String(date.getHours()).padStart(2, "0");
    const m = String(date.getMinutes()).padStart(2, "0");
    return `TESZT ÜZEMMÓD • Szimulált idő: ${days[date.getDay()]}, ${h}:${m}`;
  }

  function init() {
    const panel = document.createElement("aside");
    panel.className = "teszt-panel";
    panel.innerHTML = `
      <div class="teszt-fejlec">
        <span class="teszt-jelveny" id="teszt-statusz">${formatStatus(simulatedDate)}</span>
        <button type="button" class="teszt-gomb" id="teszt-min-gomb">Elrejtés / Mutatás</button>
      </div>
      <div class="teszt-tartalom">
        <div class="teszt-sor">
          <button type="button" class="teszt-gomb" id="teszt-elozo-ora">-1 óra</button>
          <button type="button" class="teszt-gomb" id="teszt-elozo-fel">-30 perc</button>
          <input type="range" min="0" max="47" value="${getHalfHourSlot(simulatedDate)}" class="teszt-csuszka" id="teszt-csuszka" aria-label="Félóra kiválasztása">
          <button type="button" class="teszt-gomb" id="teszt-kov-fel">+30 perc</button>
          <button type="button" class="teszt-gomb" id="teszt-kov-ora">+1 óra</button>
          <button type="button" class="teszt-gomb kiemelt" id="teszt-play">▶ 24 órás lejátszás</button>
        </div>
        <div class="teszt-sor">
          <button type="button" class="teszt-gomb" data-h="23" data-m="0">23:00 (Éjjel)</button>
          <button type="button" class="teszt-gomb" data-h="4" data-m="0">04:00 (Kelés)</button>
          <button type="button" class="teszt-gomb" data-h="6" data-m="30">06:30 (Félóra)</button>
          <button type="button" class="teszt-gomb" data-h="7" data-m="0">07:00 (Gyógyszer)</button>
          <button type="button" class="teszt-gomb" data-h="12" data-m="0">12:00 (Dél)</button>
          <button type="button" class="teszt-gomb" data-h="18" data-m="0">18:00 (Este)</button>
          <button type="button" class="teszt-gomb veszely" id="teszt-ack-torles">Nyugtázás törlése</button>
          <button type="button" class="teszt-gomb" id="teszt-valos">Valós óra</button>
        </div>
      </div>
    `;
    document.body.appendChild(panel);

    const statusEl = panel.querySelector("#teszt-statusz");
    const sliderEl = panel.querySelector("#teszt-csuszka");
    const playBtn = panel.querySelector("#teszt-play");

    const syncUI = () => {
      sliderEl.value = getHalfHourSlot(simulatedDate);
      statusEl.textContent = formatStatus(simulatedDate);
      onTimeChange();
    };

    panel.querySelector("#teszt-min-gomb").addEventListener("click", () => {
      panel.classList.toggle("minimalizalt");
    });

    panel.querySelector("#teszt-elozo-ora").addEventListener("click", () => {
      stopAutoPlay(playBtn);
      simulatedDate.setHours(simulatedDate.getHours() - 1);
      syncUI();
    });

    panel.querySelector("#teszt-elozo-fel").addEventListener("click", () => {
      stopAutoPlay(playBtn);
      simulatedDate.setMinutes(simulatedDate.getMinutes() - 30);
      syncUI();
    });

    panel.querySelector("#teszt-kov-fel").addEventListener("click", () => {
      stopAutoPlay(playBtn);
      simulatedDate.setMinutes(simulatedDate.getMinutes() + 30);
      syncUI();
    });

    panel.querySelector("#teszt-kov-ora").addEventListener("click", () => {
      stopAutoPlay(playBtn);
      simulatedDate.setHours(simulatedDate.getHours() + 1);
      syncUI();
    });

    sliderEl.addEventListener("input", (e) => {
      stopAutoPlay(playBtn);
      const slot = Number(e.target.value);
      simulatedDate.setHours(Math.floor(slot / 2), (slot % 2) * 30, 0, 0);
      syncUI();
    });

    panel.querySelectorAll("[data-h]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopAutoPlay(playBtn);
        simulatedDate.setHours(Number(btn.dataset.h), Number(btn.dataset.m), 0, 0);
        syncUI();
      });
    });

    playBtn.addEventListener("click", () => {
      if (autoPlayTimer) {
        stopAutoPlay(playBtn);
      } else {
        playBtn.textContent = "⏸ Megállítás";
        autoPlayTimer = setInterval(() => {
          simulatedDate.setMinutes(simulatedDate.getMinutes() + 30);
          syncUI();
        }, 1200); // 1,2 másodpercenként fél órát léptet
      }
    });

    panel.querySelector("#teszt-ack-torles").addEventListener("click", () => {
      clearAckStorage();
      syncUI();
    });

    panel.querySelector("#teszt-valos").addEventListener("click", () => {
      stopAutoPlay(playBtn);
      simulatedDate = new Date();
      syncUI();
    });
  }

  return {
    isActive: () => true,
    getSimulatedDate: () => new Date(simulatedDate.getTime()),
    init
  };
}