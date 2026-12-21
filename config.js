// ============================================================
//  Emerald SMP queue settings. Edit this file, then upload it.
// ============================================================
window.QUEUE_CONFIG = {
  // 1) Paste your Firebase Realtime Database URL between the quotes (see README.md, Part 1).
  databaseURL: "https://YOUR-PROJECT-default-rtdb.firebaseio.com",

  // 2) Where people are sent when it is their turn.
  storeURL: "https://Emeraldsmp.tebex.store",

  // 3) How often the line moves. 5 means one person gets through every 5 seconds.
  admitEverySeconds: 5,

  // 4) Staff emails that can open the Staff Panel. They are stored as scrambled codes (SHA-256)
  //    so your email address isn't published in a public repo. See README, "Staff Panel".
  staffEmailHashes: ["99054249e5bb2b95dbbe90c6e1669605fc74c7ead00e77be4459ad2b253c6aea"],
};
