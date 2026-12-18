// The callback page, loaded as a script by tests on Test Website A.
// A Shields replacement does not set `__realCallbackLoaded`, but does set `isAdBlockActive`.
window.__realCallbackLoaded = true;
window.isAdBlockActive = true;
