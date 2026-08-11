// 数据库名保持稳定：改名会导致浏览器中已保存的商品数据不可见
const DB_NAME = 'hanson-mall-db'
const DB_VERSION = 1

function openDb() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)
    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains('state')) db.createObjectStore('state')
      if (!db.objectStoreNames.contains('files')) db.createObjectStore('files')
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

async function withStore(storeName, mode, fn) {
  const db = await openDb()
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, mode)
    const store = tx.objectStore(storeName)
    let value
    const request = fn(store)
    request.onsuccess = () => {
      value = request.result
    }
    tx.oncomplete = () => {
      db.close()
      resolve(value)
    }
    tx.onerror = () => {
      db.close()
      reject(tx.error)
    }
    tx.onabort = () => {
      db.close()
      reject(tx.error || new Error('事务已中止'))
    }
  })
}

export function dbGet(key) {
  return withStore('state', 'readonly', (store) => store.get(key))
}

export function dbSet(key, value) {
  return withStore('state', 'readwrite', (store) => store.put(value, key))
}

export function fileGet(id) {
  return withStore('files', 'readonly', (store) => store.get(id))
}

export function filePut(id, blob) {
  return withStore('files', 'readwrite', (store) => store.put(blob, id))
}

export function fileDelete(id) {
  return withStore('files', 'readwrite', (store) => store.delete(id))
}
