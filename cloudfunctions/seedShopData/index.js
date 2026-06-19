const cloud = require('wx-server-sdk');
const seed = require('./seed');

cloud.init({ env: cloud.DYNAMIC_CURRENT_ENV });
const db = cloud.database();

async function clearCollection(name) {
  const res = await db.collection(name).limit(1000).get().catch(() => ({ data: [] }));
  await Promise.all(res.data.map((item) => db.collection(name).doc(item._id).remove()));
}

async function addAll(name, items) {
  await Promise.all(items.map((item) => db.collection(name).add({ data: item })));
}

exports.main = async () => {
  await clearCollection('stores');
  await clearCollection('announcements');
  await clearCollection('categories');
  await clearCollection('products');

  await addAll('stores', seed.stores || [seed.store]);
  await addAll('announcements', seed.announcements);
  await addAll('categories', seed.categories);
  await addAll('products', seed.products);

  return {
    ok: true,
    seeded: {
      stores: (seed.stores || [seed.store]).length,
      announcements: seed.announcements.length,
      categories: seed.categories.length,
      products: seed.products.length
    }
  };
};


