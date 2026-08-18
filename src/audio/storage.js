// ============================================================================
// NAVRATRI RAMZAT - LOCAL INDEXEDDB MUSIC STORAGE
// Allows users to store custom uploaded MP3/WAV tracks locally in the browser
// ============================================================================

const DB_NAME = 'NavratriRamzatDB';
const DB_VERSION = 1;
const STORE_NAME = 'userTracks';

function openDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = (e) => resolve(e.target.result);
    request.onerror = (e) => reject(e.target.error);
  });
}

export async function saveUserTrack(track) {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    await store.put(track);
    return true;
  } catch (err) {
    console.error("Failed to save track to IndexedDB:", err);
    return false;
  }
}

export async function getUserTracks() {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readonly');
    const store = tx.objectStore(STORE_NAME);
    return new Promise((resolve) => {
      const request = store.getAll();
      request.onsuccess = () => resolve(request.result || []);
      request.onerror = () => resolve([]);
    });
  } catch (err) {
    console.error("Failed to get tracks from IndexedDB:", err);
    return [];
  }
}

export async function deleteUserTrack(trackId) {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    await store.delete(trackId);
    return true;
  } catch (err) {
    console.error("Failed to delete track from IndexedDB:", err);
    return false;
  }
}
