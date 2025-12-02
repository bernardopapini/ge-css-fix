const enabledToggle = document.getElementById("enabledToggle");
const hideScrollbarToggle = document.getElementById("hideScrollbarToggle");

chrome.storage.sync.get(
  {
    geCssFixEnabled: true,
    geHideScrollbarEnabled: false,
  },
  ({ geCssFixEnabled, geHideScrollbarEnabled }) => {
    enabledToggle.checked = geCssFixEnabled;
    hideScrollbarToggle.checked = geHideScrollbarEnabled;
  }
);

enabledToggle.addEventListener("change", () => {
  chrome.storage.sync.set(
    { geCssFixEnabled: enabledToggle.checked },
    notifyContentScript
  );
});

hideScrollbarToggle.addEventListener("change", () => {
  chrome.storage.sync.set(
    { geHideScrollbarEnabled: hideScrollbarToggle.checked },
    notifyContentScript
  );
});

function notifyContentScript() {
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const activeTab = tabs[0];
    if (!activeTab) return;

    chrome.tabs.sendMessage(activeTab.id, {
      type: "GE_CSS_FIX_STATE_CHANGED",
    });
  });
}
