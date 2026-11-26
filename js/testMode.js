import { TEST_MODE } from './config.js';

export function createTestController(onTimeChange) {
  const urlParams = new URLSearchParams(window.location.search);
  const activeByUrl = TEST_MODE.allowUrlParam && urlParams.get("teszt") === "1";
  const isEnabled = Boolean(TEST_MODE.enabled || activeByUrl);

  let simulatedDate = new Date();
  simulatedDate.setMinutes(0, 0, 0);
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

  function formatStatus(date) {
    const days = ["Vasárnap", "Hétfő", "Kedd", "Szerda", "Csütörtök", "Péntek", "Szombat"];
    const h = String(date.getHours()).padStart(2, "0");
    return `TESZT ÜZEMMÓD • Szimulált idő: ${days[date.getDay()]}, ${h}:00`;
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
          <button type="button" class="teszt-gomb" id="teszt-elozo">-1 óra</button>
          <input type="range" min="0" max="23" value="${simulatedDate.getHours()}" class="teszt-csuszka" id="teszt-csuszka" aria-label="Óra kiválasztása">
          <button type="button" class="teszt-gomb" id="teszt-kovetkezo">+1 óra</button>
          <button type="button" class="teszt-gomb kiemelt" id="teszt-play">▶ 24 órás lejátszás</button>
        </div>
        <div class="teszt-sor">
          <button type="button" class="teszt-gomb" data-preset="23">23:00 (Éjjel)</button>
          <button type="button" class="teszt-gomb" data-preset="4">04:00 (Kelés)</button>
          <button type="button" class="teszt-gomb" data-preset="7">07:00 (Gyógyszer)</button>
          <button type="button" class="teszt-gomb" data-preset="12">12:00 (Dél)</button>
          <button type="button" class="teszt-gomb" data-preset="18">18:00 (Este)</button>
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
      sliderEl.value = simulatedDate.getHours();
      statusEl.textContent = formatStatus(simulatedDate);
      onTimeChange();
    };

    panel.querySelector("#teszt-min-gomb").addEventListener("click", () => {
      panel.classList.toggle("minimalizalt");
    });

    panel.querySelector("#teszt-elozo").addEventListener("click", () => {
      stopAutoPlay(playBtn);
      simulatedDate.setHours(simulatedDate.getHours() - 1);
      syncUI();
    });

    panel.querySelector("#teszt-kovetkezo").addEventListener("click", () => {
      stopAutoPlay(playBtn);
      simulatedDate.setHours(simulatedDate.getHours() + 1);
      syncUI();
    });

    sliderEl.addEventListener("input", (e) => {
      stopAutoPlay(playBtn);
      simulatedDate.setHours(Number(e.target.value), 0, 0, 0);
      syncUI();
    });

    panel.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stopAutoPlay(playBtn);
        simulatedDate.setHours(Number(btn.dataset.preset), 0, 0, 0);
        syncUI();
      });
    });

    playBtn.addEventListener("click", () => {
      if (autoPlayTimer) {
        stopAutoPlay(playBtn);
      } else {
        playBtn.textContent = "⏸ Megállítás";
        autoPlayTimer = setInterval(() => {
          simulatedDate.setHours(simulatedDate.getHours() + 1);
          syncUI();
        }, 1500); // 1,5 másodpercenként léptet 1 órát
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