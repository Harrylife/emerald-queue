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

  // 4) Staff Google sign-in. Paste the values from Firebase (README, "Staff sign-in", step 3).
  //    These are not secret. Anyone can see them on any Firebase website.
  firebaseConfig: {
    apiKey: "YOUR-API-KEY",
    authDomain: "YOUR-PROJECT.firebaseapp.com",
    projectId: "YOUR-PROJECT",
  },
};
