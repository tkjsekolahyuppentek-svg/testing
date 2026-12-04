
const React = require("react");

exports.onRenderBody = ({ setHeadComponents }) => {
  setHeadComponents([
    // Google AdSense Script
    React.createElement("script", {
      key: "google-adsense",
      async: true,
      src: "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3629457818537852",
      crossOrigin: "anonymous",
    }),

    // Google AdSense Meta Tag
    React.createElement("meta", {
      key: "google-adsense-account",
      name: "google-adsense-account",
      content: "ca-pub-3629457818537852",
    }),
  ]);
};
