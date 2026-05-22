/**
 * background.js — Service Worker
 *
 * - Toolbar badge: open tab count with color coding
 * - tabOpenedAt: tracks when each tab was first opened (persisted locally)
 */

const TAB_OPENED_AT_KEY = 'tabOpenedAt';

// ─── Tab open time tracking ───────────────────────────────────────────────────

async function getTabOpenedAtMap() {
  const result = await chrome.storage.local.get(TAB_OPENED_AT_KEY);
  return result[TAB_OPENED_AT_KEY] || {};
}

async function setTabOpenedAtMap(map) {
  await chrome.storage.local.set({ [TAB_OPENED_AT_KEY]: map });
}

async function recordTabOpened(tabId) {
  if (tabId == null) return;
  const map = await getTabOpenedAtMap();
  map[tabId] = Date.now();
  await setTabOpenedAtMap(map);
}

async function removeTabOpened(tabId) {
  const map = await getTabOpenedAtMap();
  if (map[tabId] == null) return;
  delete map[tabId];
  await setTabOpenedAtMap(map);
}

/**
 * bootstrapTabOpenedAt()
 *
 * Backfills timestamps for tabs missing from storage (e.g. after install/reload)
 * and prunes entries for tabs that no longer exist.
 */
async function bootstrapTabOpenedAt() {
  const tabs = await chrome.tabs.query({});
  const map = await getTabOpenedAtMap();
  const openIds = new Set();
  let changed = false;
  const now = Date.now();

  for (const tab of tabs) {
    if (tab.id == null) continue;
    openIds.add(tab.id);
    if (map[tab.id] == null) {
      map[tab.id] = now;
      changed = true;
    }
  }

  for (const id of Object.keys(map)) {
    if (!openIds.has(Number(id))) {
      delete map[id];
      changed = true;
    }
  }

  if (changed) await setTabOpenedAtMap(map);
}

// ─── Badge updater ────────────────────────────────────────────────────────────

/**
 * updateBadge()
 *
 * Counts open real-web tabs and updates the extension's toolbar badge.
 * "Real" tabs = not chrome://, not extension pages, not about:blank.
 */
async function updateBadge() {
  try {
    const tabs = await chrome.tabs.query({});

    const count = tabs.filter(t => {
      const url = t.url || '';
      return (
        !url.startsWith('chrome://') &&
        !url.startsWith('chrome-extension://') &&
        !url.startsWith('about:') &&
        !url.startsWith('edge://') &&
        !url.startsWith('brave://')
      );
    }).length;

    await chrome.action.setBadgeText({ text: count > 0 ? String(count) : '' });

    if (count === 0) return;

    let color;
    if (count <= 10) {
      color = '#3d7a4a';
    } else if (count <= 20) {
      color = '#b8892e';
    } else {
      color = '#b35a5a';
    }

    await chrome.action.setBadgeBackgroundColor({ color });

  } catch {
    chrome.action.setBadgeText({ text: '' });
  }
}

// ─── Event listeners ──────────────────────────────────────────────────────────

chrome.runtime.onInstalled.addListener(() => {
  bootstrapTabOpenedAt();
  updateBadge();
});

chrome.runtime.onStartup.addListener(() => {
  bootstrapTabOpenedAt();
  updateBadge();
});

chrome.tabs.onCreated.addListener((tab) => {
  recordTabOpened(tab.id);
  updateBadge();
});

chrome.tabs.onRemoved.addListener((tabId) => {
  removeTabOpened(tabId);
  updateBadge();
});

chrome.tabs.onUpdated.addListener(() => {
  updateBadge();
});

// ─── Initial run ─────────────────────────────────────────────────────────────

bootstrapTabOpenedAt();
updateBadge();
