const store = {
  id: 'store_001',
  name: '谷藏延平店',
  avatar: '/assets/images/store-avatar.png',
  address: '南平市延平区人民路 88 号',
  phone: '020-88888888',
  hours: '09:00-22:00',
  deliveryRange: '门店 3 公里内配送',
  pickupNotice: '下单后请等待店员接单备货，再到店自取。',
  enabled: true,
  sort: 1
};

const stores = [
  store,
  {
    id: 'store_002',
    name: '谷藏长乐店',
    avatar: '/assets/images/store-avatar.png',
    address: '福州市长乐区吴航路 208 号',
    phone: '020-66668888',
    hours: '10:00-22:30',
    deliveryRange: '门店 5 公里内配送',
    pickupNotice: '长乐店支持当日自取，热门新品请先等接单通知。',
    enabled: true,
    sort: 2
  },
  {
    id: 'store_003',
    name: '谷藏福清店',
    avatar: '/assets/images/store-avatar.png',
    address: '福清市清昌大道 18 号',
    phone: '020-55556666',
    hours: '10:00-21:30',
    deliveryRange: '门店 4 公里内配送',
    pickupNotice: '福清店支持预约自取，配送请确认地址在范围内。',
    enabled: true,
    sort: 3
  }
];

const announcements = [
  { id: 'a_001', title: '今日营业正常', content: '支持到店自取和门店配送。', publishedAt: '2026-06-16 09:00', enabled: true, sort: 1 },
  { id: 'a_002', title: '满 59 元免配送服务费', content: '配送范围内订单满 59 元免基础配送费。', publishedAt: '2026-06-16 10:00', enabled: true, sort: 2 }
];

const categories = [
  { id: 'c_new', name: '上新谷子', shortName: '新', enabled: true, sort: 1 },
  { id: 'c_preorder', name: '预定模式', shortName: '预', enabled: true, sort: 2 },
  { id: 'c_tarot', name: '塔罗指引', shortName: '塔', enabled: true, sort: 3 },
  { id: 'c_resale', name: '退坑回血', shortName: '回', enabled: true, sort: 4 }
];

const products = [
  { id: 'p_badge', name: '新品徽章盲盒', shortName: '徽章', categoryId: 'c_new', color: '#ef4444', price: 29.9, unit: '个', stock: 58, sales: 126, specs: ['单个', '三个装'], description: '今日上新，随机掉落喜欢的角色。', enabled: true, sort: 1 },
  { id: 'p_stand', name: '预定亚克力立牌', shortName: '立牌', categoryId: 'c_preorder', color: '#f97316', price: 49.9, unit: '件', stock: 36, sales: 98, specs: ['小号', '大号'], description: '预定模式，到货后优先通知取货。', enabled: true, sort: 2 },
  { id: 'p_tarot', name: '塔罗指引卡', shortName: '塔罗', categoryId: 'c_tarot', color: '#8b5cf6', price: 19.9, unit: '张', stock: 80, sales: 76, specs: ['单张', '三张套组'], description: '为今日推荐和购物灵感留一个位置。', enabled: true, sort: 3 },
  { id: 'p_resale', name: '退坑回血寄售位', shortName: '回血', categoryId: 'c_resale', color: '#0ea5e9', price: 9.9, unit: '次', stock: 200, sales: 342, specs: ['普通寄售', '加急寄售'], description: '为闲置谷子提供寄售和回收入口。', enabled: true, sort: 4 }
];

module.exports = { store, stores, announcements, categories, products };


