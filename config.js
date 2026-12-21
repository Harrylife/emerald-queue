// ============================================================
//  Emerald SMP queue settings. Edit this file, then upload it.
// ============================================================
window.QUEUE_CONFIG = {
  // 1) Paste your Firebase Realtime Database URL between the quotes (see README.md, Part 1).
  databaseURL: "https://emerald-queue-default-rtdb.firebaseio.com/",

  // 2) Where people are sent when it is their turn.
  storeURL: "https://Emeraldsmp.tebex.store",

  // 3) How often the line moves. 5 means one person gets through every 5 seconds.
  admitEverySeconds: 5,
};
