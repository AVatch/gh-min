// GitHub Minimal - Popup Script

document.addEventListener('DOMContentLoaded', function() {
  const toggle = document.getElementById('toggle');
  const status = document.getElementById('status');

  // Load current state
  chrome.storage.sync.get({ enabled: true }, function(data) {
    toggle.checked = data.enabled;
    updateStatus(data.enabled);
  });

  // Handle toggle changes
  toggle.addEventListener('change', function() {
    const enabled = toggle.checked;

    // Save state
    chrome.storage.sync.set({ enabled: enabled }, function() {
      updateStatus(enabled);

      // Send message to content script on GitHub tabs
      chrome.tabs.query({ url: 'https://github.com/*' }, function(tabs) {
        tabs.forEach(function(tab) {
          chrome.tabs.sendMessage(tab.id, { action: 'toggle', enabled: enabled }).catch(() => {
            // Ignore errors for tabs without content script
          });
        });
      });
    });
  });

  function updateStatus(enabled) {
    status.textContent = enabled ? 'Active' : 'Disabled';
  }
});
