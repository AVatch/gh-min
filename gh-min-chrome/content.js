// GitHub Minimal - Content Script

(function() {
  'use strict';

  // Check if we're on the signed-in dashboard (not marketing page)
  function isSignedInDashboard() {
    // The feed-left-sidebar only exists when signed in
    const sidebar = document.querySelector('aside.feed-left-sidebar, aside[class*="feed-left-sidebar"]');
    // Also check for the repositories list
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
    chrome.storage.sync.get({ enabled: true }, function(data) {
      setMinimalMode(data.enabled);
    });

    // Listen for toggle messages from popup
    chrome.runtime.onMessage.addListener(function(message, sender, sendResponse) {
      if (message.action === 'toggle') {
        setMinimalMode(message.enabled);
        sendResponse({ success: true });
      }
    });

    // Use MutationObserver to handle GitHub's SPA navigation
    const observer = new MutationObserver(function(mutations) {
      // Re-check and apply if needed when DOM changes
      chrome.storage.sync.get({ enabled: true }, function(data) {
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

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
