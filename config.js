// ============================================================
//  Emerald SMP queue settings. Edit this file, then upload it.
// ============================================================
window.QUEUE_CONFIG = {
  // 1) Paste your Firebase Realtime Database URL between the quotes (see README.md, Part 1).
  databaseURL: "https://emerald-queue-default-rtdb.firebaseio.com/",

  // 2) Where people are sent when it is their turn.
  storeURL: "https://Emeraldsmp.tebex.store",

  // 3) How often the line moves. 5 means one person gets through every 5 seconds.
  admitEverySeconds: 30,

  // 4) Staff Google sign-in. Paste the values from Firebase (README, "Staff sign-in", step 3).
  //    These are not secret. Anyone can see them on any Firebase website.
  firebaseConfig: {
    apiKey: "AIzaSyCbkgN8-CaqP58HAj00Jexpt433Vk_jtlI",
    authDomain: "emerald-queue.firebaseapp.com",
    projectId: "emerald-queue",
  },
};
