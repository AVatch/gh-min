// GH Minimal - Popup Script (Firefox)

document.addEventListener('DOMContentLoaded', function() {
  const toggle = document.getElementById('toggle');
  const status = document.getElementById('status');

  // Load current state
  browser.storage.sync.get({ enabled: true }).then(function(data) {
    toggle.checked = data.enabled;
    updateStatus(data.enabled);
  });

  // Handle toggle changes
  toggle.addEventListener('change', function() {
    const enabled = toggle.checked;

    // Save state
    browser.storage.sync.set({ enabled: enabled }).then(function() {
      updateStatus(enabled);

      // Send message to content script on GitHub tabs
      browser.tabs.query({ url: 'https://github.com/*' }).then(function(tabs) {
        tabs.forEach(function(tab) {
          browser.tabs.sendMessage(tab.id, { action: 'toggle', enabled: enabled }).catch(() => {});
        });
      });
    });
  });

  function updateStatus(enabled) {
    status.textContent = enabled ? 'Active' : 'Disabled';
  }
});
