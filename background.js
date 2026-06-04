// service worker — открывает приветствие при установке
chrome.runtime.onInstalled.addListener(function (d) {
  if (d.reason === "install") {
    chrome.tabs.create({ url: "welcome.html" }).catch(function () {});
  }
});
