// DeepSolar Nigeria map settings: example with comments.
// Copy what you need into config.js (same folder as index.html). The page reads config.js on load.
//
// googleKey
//   A Google Maps Platform API key with the Map Tiles API turned on.
//   - Leave it as "" and the map uses Esri imagery. Viewers can still paste their own key in the panel;
//     a pasted key is kept only in that viewer's browser.
//   - Put a key here and every viewer sees Google satellite imagery by default, with no prompt.
//   - Anyone who opens the site can read this key. That is normal for map keys, but ONLY use a key that is
//     restricted in Google Cloud Console:
//       Application restriction: Websites (HTTP referrers), e.g.  https://YOUR-USER.github.io/YOUR-REPO/*
//       API restriction:         Map Tiles API only
//     README_DEPLOY.md explains the steps. Tile use is billed to the key's Google Cloud project
//     (2D Map Tiles: first 100,000 tiles a month free at the time of writing; check current pricing).
//
// googleLogo (optional)
//   Path to Google's official "Google Maps" logo image, if you add it to the site (for example
//   "img/google_maps_logo.png"). Get it from the Google Maps attribution assets linked on the
//   Map Tiles API policies page. If left "", the map shows the text "Google Maps" instead.
//
window.DSN_CONFIG = {
  googleKey: "",          // e.g. "AIza..."  (restricted key only; never a key that can call other APIs)
  googleLogo: ""          // e.g. "img/google_maps_logo.png"
};
