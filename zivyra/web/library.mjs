// Opening IndexedDB is itself opt-in. Save only the reproducible input, never a reading.
export async function library(action, input) {
  const db = await new Promise((resolve, reject) => {
    const req = indexedDB.open('zivyra-local', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('birth', { autoIncrement: true });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
  try {
    const methods = { list: 'getAllKeys', save: 'add', read: 'get', remove: 'delete', erase: 'clear' };
    return await new Promise((resolve, reject) => {
      const tx = db.transaction('birth', ['list', 'read'].includes(action) ? 'readonly' : 'readwrite');
      const store = tx.objectStore('birth');
      const req = store[methods[action]](...(input === undefined ? [] : [input]));
      tx.oncomplete = () => resolve(req.result);
      tx.onabort = () => reject(tx.error);
    });
  } finally {
    db.close();
  }
}
