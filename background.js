chrome.alarms.onAlarm.addListener(async (alarm) => {
  const data = await chrome.storage.local.get({ reminders: {} });
  const reminder = data.reminders[alarm.name];
  if (!reminder) return;

  chrome.notifications.create(alarm.name, {
    type: "basic",
    iconUrl: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==",
    title: "Tab Reminder",
    message: reminder.note ? `${reminder.title} — ${reminder.note}` : reminder.title,
    priority: 2
  });
});

chrome.notifications.onClicked.addListener(async (notificationId) => {
  const data = await chrome.storage.local.get({ reminders: {} });
  const reminder = data.reminders[notificationId];

  if (reminder?.url) {
    await chrome.tabs.create({ url: reminder.url });
  }

  delete data.reminders[notificationId];
  await chrome.storage.local.set({ reminders: data.reminders });
  chrome.alarms.clear(notificationId);
  chrome.notifications.clear(notificationId);
});