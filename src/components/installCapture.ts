/**
 * Inline script for the site layout's HTML: keeps the browser's "install app" offer from showing
 * on its own, and holds it for InstallPrompt, which shows it at a better moment.
 */
export const installCaptureScript = `addEventListener("beforeinstallprompt",function(e){e.preventDefault();window.__lchInstall=e})`;
