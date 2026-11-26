import { REFRESH_INTERVAL_MS } from './config.js';
import { getTimeInfo } from './timeService.js';
import { getCurrentScheduleState, markWindowAsAcknowledged } from './scheduleEngine.js';
import { UIRenderer } from './uiRenderer.js';
import { initKioskGuard } from './kioskGuard.js';
import { createTestController } from './testMode.js';

let currentTimeInfo = null;
let currentScheduleState = null;

const testController = createTestController(() => updateScreen());

const ui = new UIRenderer(() => {
  if (currentTimeInfo && currentScheduleState) {
    markWindowAsAcknowledged(currentTimeInfo.dateKey, currentScheduleState.id);
    updateScreen();
  }
});

function updateScreen() {
  const now = testController.isActive()
    ? testController.getSimulatedDate()
    : new Date();

  currentTimeInfo = getTimeInfo(now);
  currentScheduleState = getCurrentScheduleState(currentTimeInfo);
  ui.render(currentTimeInfo, currentScheduleState);
}

function registerOfflineWorker() {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch((err) => {
      console.warn("Service Worker regisztráció sikertelen:", err);
    });
  }
}

function init() {
  initKioskGuard();
  registerOfflineWorker();
  testController.init();
  updateScreen();
  setInterval(updateScreen, REFRESH_INTERVAL_MS);
}

init();