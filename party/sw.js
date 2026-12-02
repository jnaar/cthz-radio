// Keeps the madlibs page out of the radio's offline cache so everyone always gets the latest copy.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
