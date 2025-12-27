// GH Minimal - Content Script (Firefox)

(function() {
  'use strict';

  // Check if we're on the signed-in dashboard (not marketing page)
  function isSignedInDashboard() {
    const sidebar = document.querySelector('aside.feed-left-sidebar, aside[class*="feed-left-sidebar"]');
    const repoList = document.querySelector('[data-filterable-for="dashboard-repos-filter-left"]');
    return sidebar !== null || repoList !== null;
  }

  // Apply or remove the minimal mode
  function setMinimalMode(enabled) {
    if (enabled && isSignedInDashboard()) {
      document.body.classList.add('gh-min-active');
    } else {
      document.body.classList.remove('gh-min-active');
    }
  }

  // Initialize on page load
  function init() {
    // Get the current enabled state (default: true)
    browser.storage.sync.get({ enabled: true }).then(function(data) {
      setMinimalMode(data.enabled);
    });

    // Listen for toggle messages from popup
    browser.runtime.onMessage.addListener(function(message, sender, sendResponse) {
      if (message.action === 'toggle') {
        setMinimalMode(message.enabled);
      }
    });

    // Use MutationObserver to handle dynamic content loading
    const observer = new MutationObserver(function(mutations) {
      browser.storage.sync.get({ enabled: true }).then(function(data) {
        if (data.enabled && isSignedInDashboard() && !document.body.classList.contains('gh-min-active')) {
          document.body.classList.add('gh-min-active');
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
