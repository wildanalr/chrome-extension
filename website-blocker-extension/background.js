const blockedSites = [
  

  "facebook.com"
];

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tab.url) {
   
    if (blockedSites.some(site => tab.url.includes(site))) {
      chrome.tabs.update(tabId, {
        url: chrome.runtime.getURL("blocked.html")
      });
    }
  }
});