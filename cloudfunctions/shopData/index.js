const cloud = require('wx-server-sdk');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

async function getCollection(name, fallback) {
  try {
    const res = await db.collection(name).where({ enabled: true }).orderBy('sort', 'asc').get();
    return res.data.length ? res.data : fallback;
  } catch (error) {
    return fallback;
  }
}

const fallback = require('./seed');

exports.main = async () => {
  const stores = await getCollection('stores', fallback.stores || [fallback.store]);
  return {
    store: stores[0] || fallback.store,
    stores,
    announcements: await getCollection('announcements', fallback.announcements),
    categories: await getCollection('categories', fallback.categories),
    products: await getCollection('products', fallback.products)
  };
};
