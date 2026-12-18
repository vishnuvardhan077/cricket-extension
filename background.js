// Cricket Master Hub - Background Service Worker

// Initialize defaults on installation
chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.sync.set({
    favoriteTeam: 'India',
    theme: 'turf-green',
    notificationsEnabled: true
  }, () => {
    console.log("Cricket Master Hub Dhoni Edition defaults initialized.");
  });

  // Create alarm for periodic background check
  chrome.alarms.create('simCricketBackground', { periodInMinutes: 1 });
});

// Listener for Alarms
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'simCricketBackground') {
    triggerBackgroundAlert();
  }
});

// Message listener from newtab dashboard
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "triggerNotification") {
    showNotification(request.title, request.message);
    sendResponse({ status: "success" });
  }
});

function showNotification(title, message) {
  chrome.storage.sync.get('notificationsEnabled', (data) => {
    if (data.notificationsEnabled === false) return;

    chrome.notifications.create({
      type: 'basic',
      iconUrl: 'icons/icon128.png',
      title: title,
      message: message,
      priority: 2,
      silent: false
    });
  });
}

function triggerBackgroundAlert() {
  chrome.storage.sync.get('notificationsEnabled', (data) => {
    if (!data.notificationsEnabled) return;

    // 10% chance to trigger background notification
    if (Math.random() < 0.1) {
      const msQuotes = [
        "Defend the target under pressure! MS Dhoni's captaincy simulation is active.",
        "A quiet stadium roar echoes... Open your new tab to check IPL and BBL scores!",
        "MS Dhoni is batting at the death overs in the simulated league! Will he hit the winning helicopter shot?"
      ];
      const randomQuote = msQuotes[Math.floor(Math.random() * msQuotes.length)];
      showNotification("🏏 Stadium Match Alert!", randomQuote);
    }
  });
}
