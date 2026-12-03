// ---- Download settings: change these when you publish a new APK. ----
// APK_URL can be the file in this site (downloads/lino-cuts.apk) or a full
// link, e.g. a GitHub Release asset, if the APK is too big for the repo.
const APK_URL = "downloads/lino-cuts.apk";
const VERSION = "1.1.3";
const SIZE = "64 MB"; // e.g. "52 MB"; leave empty to hide

document.querySelectorAll(".js-download").forEach((a) => {
  a.href = APK_URL;
});
document.querySelectorAll(".js-version").forEach((el) => {
  el.textContent = `Version ${VERSION}`;
});
document.querySelectorAll(".js-size").forEach((el) => {
  el.textContent = SIZE ? `${SIZE} · Android 7.0 or newer` : "Android 7.0 or newer";
});

document.getElementById("year").textContent = new Date().getFullYear();
