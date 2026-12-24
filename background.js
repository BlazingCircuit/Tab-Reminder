chrome.alarms.onAlarm.addListener(async (alarm) => {
  const data = await chrome.storage.local.get({ reminders: {} });
  const reminder = data.reminders[alarm.name];

  const title = reminder?.title || "Tab Reminder";
  const message = reminder?.note ? `${title} – ${reminder.note}` : title;

  chrome.notifications.create(alarm.name, {
    type: "basic",
    iconUrl: chrome.runtime.getURL("icons/icontested.png"),
    title: "Tab Reminder",
    message,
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
