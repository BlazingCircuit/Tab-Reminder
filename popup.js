const tabTitleEl = document.getElementById("tabTitle");
const noteEl = document.getElementById("note");
const closeTabEl = document.getElementById("closeTab");
const statusEl = document.getElementById("status");
const listEl = document.getElementById("remindersList");

let currentTab = null;

async function init() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  currentTab = tab;
  tabTitleEl.textContent = tab?.title || tab?.url || "No active tab";
  renderReminders();
}

async function renderReminders() {
  const data = await chrome.storage.local.get({ reminders: {} });
  const reminders = Object.values(data.reminders).sort((a, b) => a.fireAt - b.fireAt);

  if (reminders.length === 0) {
    listEl.innerHTML = `<div style="color:#6b7280;font-size:12px;">No scheduled tabs.</div>`;
    return;
  }

  listEl.innerHTML = reminders.map((r) => {
    const timeStr = new Date(r.fireAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    return `
      <div class="item">
        <div style="overflow:hidden;">
          <div class="item-title" title="${escapeHtml(r.title)}">${escapeHtml(r.title)}</div>
          <div style="color:#9ca3af;font-size:11px;">${timeStr}${r.note ? " · " + escapeHtml(r.note) : ""}</div>
        </div>
        <button class="cancel-btn" data-id="${r.id}">Cancel</button>
      </div>
    `;
  }).join("");

  listEl.querySelectorAll(".cancel-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.id;
      await chrome.alarms.clear(id);
      const data = await chrome.storage.local.get({ reminders: {} });
      delete data.reminders[id];
      await chrome.storage.local.set({ reminders: data.reminders });
      renderReminders();
    });
  });
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

document.querySelectorAll(".presets button").forEach((btn) => {
  btn.addEventListener("click", async () => {
    if (!currentTab?.url) return;

    const minutes = Number(btn.dataset.minutes);
    const id = `reminder_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const fireAt = Date.now() + minutes * 60 * 1000;

    const reminder = {
      id,
      url: currentTab.url,
      title: currentTab.title || currentTab.url,
      note: noteEl.value.trim(),
      fireAt
    };

    const data = await chrome.storage.local.get({ reminders: {} });
    data.reminders[id] = reminder;
    await chrome.storage.local.set({ reminders: data.reminders });

    await chrome.alarms.create(id, { when: fireAt });

    if (closeTabEl.checked && currentTab.id) {
      chrome.tabs.remove(currentTab.id).catch(() => {});
    }

    statusEl.textContent = `Snoozed for ${minutes} min.`;
    renderReminders();
  });
});

init();