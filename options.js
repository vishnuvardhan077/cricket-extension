// Cricket Master Hub - Options Settings Management

document.addEventListener('DOMContentLoaded', () => {
  const themeSelect = document.getElementById('theme-select');
  const favTeamSelect = document.getElementById('fav-team-select');
  const notifyCheckbox = document.getElementById('notify-checkbox');
  const saveBtn = document.getElementById('save-settings-btn');
  const statusMsg = document.getElementById('status-msg');

  // Load Saved Preferences
  if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
    chrome.storage.sync.get(['favoriteTeam', 'theme', 'notificationsEnabled'], (data) => {
      if (data.favoriteTeam) {
        favTeamSelect.value = data.favoriteTeam;
      }
      if (data.theme) {
        themeSelect.value = data.theme;
        applyTheme(data.theme);
      }
      if (data.notificationsEnabled !== undefined) {
        notifyCheckbox.checked = data.notificationsEnabled;
      }
    });
  }

  // Live Theme Preview on change
  themeSelect.addEventListener('change', (e) => {
    applyTheme(e.target.value);
  });

  function applyTheme(themeName) {
    document.body.className = ''; 
    if (themeName !== 'turf-green') {
      document.body.classList.add(themeName);
    }
  }

  // Save Settings
  saveBtn.addEventListener('click', () => {
    const selectedTheme = themeSelect.value;
    const selectedTeam = favTeamSelect.value;
    const enableNotifications = notifyCheckbox.checked;

    if (typeof chrome !== 'undefined' && chrome.storage && chrome.storage.sync) {
      chrome.storage.sync.set({
        theme: selectedTheme,
        favoriteTeam: selectedTeam,
        notificationsEnabled: enableNotifications
      }, () => {
        showSuccessMessage();
      });
    } else {
      showSuccessMessage();
      console.log("Mock saved:", { selectedTheme, selectedTeam, enableNotifications });
    }
  });

  function showSuccessMessage() {
    statusMsg.classList.add('show');
    setTimeout(() => {
      statusMsg.classList.remove('show');
    }, 2000);
  }
});
