const STORAGE_KEY = 'gucang_admin_state_v1';
const AUTH_KEY = 'gucang_admin_auth_v2';
const ADMIN_CREDENTIAL_HASH = '132d06d1a47ffff6c13f0df6a711c39cc70a7077cd1a3778cbe7379a3509e25a';

const orderStatuses = ['待支付', '已支付待接单', '已接单备货中', '待取货/配送中', '已完成', '已取消', '异常订单'];
const layoutNames = { grid: '双列卡片', list: '紧凑列表', feature: '重点推荐' };

const seedState = {
  stores: [
    {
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
    },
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
  ],
  categories: [
    { id: 'c_new', name: '上新谷子', shortName: '新', layout: 'feature', enabled: true, sort: 1 },
    { id: 'c_preorder', name: '预定模式', shortName: '预', layout: 'grid', enabled: true, sort: 2 },
    { id: 'c_tarot', name: '塔罗指引', shortName: '塔', layout: 'list', enabled: true, sort: 3 },
    { id: 'c_resale', name: '退坑回血', shortName: '回', layout: 'list', enabled: true, sort: 4 }
  ],
  products: [
    { id: 'p_badge', name: '新品徽章盲盒', shortName: '徽章', categoryId: 'c_new', color: '#ef4444', price: 29.9, unit: '个', stock: 58, sales: 126, specs: ['单个', '三个装'], description: '今日上新，随机掉落喜欢的角色。', enabled: true, sort: 1 },
    { id: 'p_stand', name: '预定亚克力立牌', shortName: '立牌', categoryId: 'c_preorder', color: '#f97316', price: 49.9, unit: '件', stock: 36, sales: 98, specs: ['小号', '大号'], description: '预定模式，到货后优先通知取货。', enabled: true, sort: 2 },
    { id: 'p_tarot', name: '塔罗指引卡', shortName: '塔罗', categoryId: 'c_tarot', color: '#8b5cf6', price: 19.9, unit: '张', stock: 80, sales: 76, specs: ['单张', '三张套组'], description: '为今日推荐和购物灵感留一个位置。', enabled: true, sort: 3 },
    { id: 'p_resale', name: '退坑回血寄售位', shortName: '回血', categoryId: 'c_resale', color: '#0ea5e9', price: 9.9, unit: '次', stock: 200, sales: 342, specs: ['普通寄售', '加急寄售'], description: '为闲置谷子提供寄售和回收入口。', enabled: true, sort: 4 }
  ],
  announcements: [
    { id: 'a_001', title: '今日营业正常', content: '支持到店自取和门店配送。', scope: 'all', publishedAt: '2026-06-16 09:00', enabled: true, sort: 1 },
    { id: 'a_002', title: '满 59 元免配送服务费', content: '配送范围内订单满 59 元免基础配送费。', scope: 'all', publishedAt: '2026-06-16 10:00', enabled: true, sort: 2 }
  ],
  orders: [
    {
      id: 'O202606170901',
      status: '已支付待接单',
      paymentStatus: '已支付',
      fulfillType: '自取',
      contactName: '林同学',
      contactPhone: '13800001111',
      address: '',
      storeId: 'store_001',
      store: { name: '谷藏延平店', phone: '020-88888888' },
      items: [
        { productId: 'p_badge', name: '新品徽章盲盒', spec: '三个装', quantity: 2, price: 29.9, subtotal: 59.8 },
        { productId: 'p_tarot', name: '塔罗指引卡', spec: '单张', quantity: 1, price: 19.9, subtotal: 19.9 }
      ],
      totalQuantity: 3,
      goodsAmount: 79.7,
      shippingFee: 0,
      totalAmount: 79.7,
      createdAt: '2026-06-17 09:01'
    },
    {
      id: 'O202606161850',
      status: '待取货/配送中',
      paymentStatus: '已支付',
      fulfillType: '配送',
      contactName: '陈店友',
      contactPhone: '13900002222',
      address: '南平市延平区滨江路 12 号',
      storeId: 'store_001',
      store: { name: '谷藏延平店', phone: '020-88888888' },
      items: [
        { productId: 'p_stand', name: '预定亚克力立牌', spec: '大号', quantity: 1, price: 49.9, subtotal: 49.9 }
      ],
      totalQuantity: 1,
      goodsAmount: 49.9,
      shippingFee: 5,
      totalAmount: 54.9,
      createdAt: '2026-06-16 18:50'
    },
    {
      id: 'O202606151126',
      status: '已完成',
      paymentStatus: '已支付',
      fulfillType: '自取',
      contactName: '周周',
      contactPhone: '13700003333',
      address: '',
      storeId: 'store_002',
      store: { name: '谷藏长乐店', phone: '020-66668888' },
      items: [
        { productId: 'p_resale', name: '退坑回血寄售位', spec: '普通寄售', quantity: 3, price: 9.9, subtotal: 29.7 }
      ],
      totalQuantity: 3,
      goodsAmount: 29.7,
      shippingFee: 0,
      totalAmount: 29.7,
      createdAt: '2026-06-15 11:26',
      completedAt: '2026-06-15 13:10'
    },
    {
      id: 'O202606131006',
      status: '已完成',
      paymentStatus: '已支付',
      fulfillType: '配送',
      contactName: '小吴',
      contactPhone: '13600004444',
      address: '福州市长乐区航城街道 8 号',
      storeId: 'store_002',
      store: { name: '谷藏长乐店', phone: '020-66668888' },
      items: [
        { productId: 'p_badge', name: '新品徽章盲盒', spec: '单个', quantity: 4, price: 29.9, subtotal: 119.6 }
      ],
      totalQuantity: 4,
      goodsAmount: 119.6,
      shippingFee: 0,
      totalAmount: 119.6,
      createdAt: '2026-06-13 10:06',
      completedAt: '2026-06-13 15:21'
    }
  ],
  activeStoreId: 'all'
};

let state = loadState();
let activeView = 'dashboard';

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved ? Object.assign(clone(seedState), saved) : clone(seedState);
  } catch (error) {
    return clone(seedState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function isAuthenticated() {
  return sessionStorage.getItem(AUTH_KEY) === 'ok';
}

function setAuthVisible(authed) {
  document.body.classList.toggle('auth-locked', !authed);
  if (!authed) {
    $('#loginPassword').value = '';
    $('#loginAccount').focus();
  }
}

async function createCredentialHash(account, password) {
  const input = new TextEncoder().encode(`${account}:${password}`);
  const buffer = await crypto.subtle.digest('SHA-256', input);
  return Array.from(new Uint8Array(buffer)).map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

async function handleLogin(event) {
  event.preventDefault();
  const account = $('#loginAccount').value.trim();
  const password = $('#loginPassword').value;
  const credentialHash = await createCredentialHash(account, password);
  if (credentialHash === ADMIN_CREDENTIAL_HASH) {
    sessionStorage.setItem(AUTH_KEY, 'ok');
    $('#loginError').textContent = '';
    setAuthVisible(true);
    showToast('登录成功');
    return;
  }
  $('#loginError').textContent = '账号或密码错误';
  $('#loginPassword').value = '';
  $('#loginPassword').focus();
}

function logout() {
  sessionStorage.removeItem(AUTH_KEY);
  setAuthVisible(false);
}

function money(value) {
  return `￥${Number(value || 0).toFixed(2)}`;
}

function uid(prefix) {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 900 + 100)}`;
}

function parseDate(value) {
  return new Date(String(value).replace(/-/g, '/'));
}

function formatNow() {
  const date = new Date();
  const pad = (value) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function getActiveStoreId() {
  return $('#storeFilter').value || 'all';
}

function getStoreOrders() {
  const storeId = getActiveStoreId();
  return storeId === 'all' ? state.orders : state.orders.filter((order) => order.storeId === storeId);
}

function getCategoryName(id) {
  const category = state.categories.find((item) => item.id === id);
  return category ? category.name : '未分类';
}

function getCategoryLevel(category) {
  let level = 1;
  let current = category;
  const visited = new Set([category.id]);
  while (current && current.parentId) {
    const parent = state.categories.find((item) => item.id === current.parentId);
    if (!parent || visited.has(parent.id)) break;
    visited.add(parent.id);
    level += 1;
    current = parent;
  }
  return level;
}

function getCategoryDescendantIds(id) {
  const result = [];
  const walk = (parentId) => {
    state.categories
      .filter((item) => (item.parentId || '') === parentId)
      .sort((a, b) => a.sort - b.sort)
      .forEach((child) => {
        result.push(child.id);
        walk(child.id);
      });
  };
  walk(id);
  return result;
}

function flattenCategories(parentId = '', level = 1) {
  return state.categories
    .filter((item) => (item.parentId || '') === parentId)
    .sort((a, b) => a.sort - b.sort)
    .flatMap((category) => [
      Object.assign({}, category, { level }),
      ...flattenCategories(category.id, level + 1)
    ]);
}

function getCategoryProductCount(category) {
  const ids = [category.id, ...getCategoryDescendantIds(category.id)];
  return state.products.filter((product) => ids.includes(product.categoryId)).length;
}

function getCategoryOptionLabel(category) {
  const prefix = category.level > 1 ? `${'　'.repeat(category.level - 1)}└ ` : '';
  return `${prefix}${category.name}`;
}

function renderCategoryParentOptions(currentId = '') {
  const blockedIds = currentId ? [currentId, ...getCategoryDescendantIds(currentId)] : [];
  const options = flattenCategories()
    .filter((category) => category.level < 3 && !blockedIds.includes(category.id))
    .map((category) => `<option value="${category.id}">${getCategoryOptionLabel(category)}</option>`)
    .join('');
  $('#categoryParent').innerHTML = `<option value="">一级分类</option>${options}`;
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 1800);
}

function setView(view) {
  activeView = view;
  $$('.nav-item').forEach((item) => item.classList.toggle('active', item.dataset.view === view));
  $$('.view').forEach((item) => item.classList.toggle('active', item.id === `${view}View`));
  const copy = {
    dashboard: ['概览', '查看今日经营、订单趋势和热销商品。'],
    products: ['商品上货', '新增、编辑、上下架商品，维护价格、库存、规格和描述。'],
    orders: ['订单管理', '查看全部订单，按状态筛选并推进履约状态。'],
    categories: ['分类布局', '增减分类、调整排序、设置小程序分类展示布局。'],
    announcements: ['公告', '发布和维护首页公告。'],
    settings: ['门店配置', '维护门店基础信息、营业时间、配送和自取规则。']
  }[view];
  $('#viewTitle').textContent = copy[0];
  $('#viewSubtitle').textContent = copy[1];
  render();
}

function renderStoreFilter() {
  const selected = state.activeStoreId || 'all';
  $('#storeFilter').innerHTML = [
    '<option value="all">全部门店</option>',
    ...state.stores.map((store) => `<option value="${store.id}">${store.name}</option>`)
  ].join('');
  $('#storeFilter').value = selected;
}

function renderCategoryOptions() {
  const options = flattenCategories()
    .map((category) => `<option value="${category.id}">${getCategoryOptionLabel(category)}</option>`)
    .join('');
  $('#productCategory').innerHTML = options;
  $('#productCategoryFilter').innerHTML = `<option value="all">全部分类</option>${options}`;
}

function renderDashboard() {
  const orders = getStoreOrders();
  const now = new Date();
  const todayKey = now.toISOString().slice(0, 10);
  const weekStart = new Date(now);
  weekStart.setDate(now.getDate() - 6);
  const monthKey = todayKey.slice(0, 7);
  const validOrders = orders.filter((order) => !['已取消', '异常订单'].includes(order.status));
  const todayOrders = validOrders.filter((order) => order.createdAt.slice(0, 10) === todayKey);
  const weekOrders = validOrders.filter((order) => parseDate(order.createdAt) >= new Date(weekStart.toDateString()));
  const monthOrders = validOrders.filter((order) => order.createdAt.slice(0, 7) === monthKey);
  const sum = (items) => items.reduce((total, item) => total + Number(item.totalAmount || 0), 0);

  $('#todaySales').textContent = money(sum(todayOrders));
  $('#todayOrders').textContent = `${todayOrders.length} 笔订单`;
  $('#weekSales').textContent = money(sum(weekOrders));
  $('#monthSales').textContent = money(sum(monthOrders));
  $('#pendingOrders').textContent = orders.filter((order) => ['已支付待接单', '已接单备货中', '待取货/配送中'].includes(order.status)).length;

  const days = Array.from({ length: 7 }).map((_, index) => {
    const date = new Date(now);
    date.setDate(now.getDate() - (6 - index));
    const key = date.toISOString().slice(0, 10);
    const amount = sum(validOrders.filter((order) => order.createdAt.slice(0, 10) === key));
    return { key, label: `${date.getMonth() + 1}/${date.getDate()}`, amount };
  });
  const maxAmount = Math.max(...days.map((item) => item.amount), 1);
  $('#trendChart').innerHTML = days.map((item) => `
    <div class="bar-item">
      <div class="bar-value">${money(item.amount)}</div>
      <div class="bar" style="height:${Math.max(16, (item.amount / maxAmount) * 210)}px"></div>
      <div class="bar-label">${item.label}</div>
    </div>
  `).join('');

  const ranked = state.products.slice().sort((a, b) => b.sales - a.sales).slice(0, 6);
  $('#rankingList').innerHTML = ranked.map((product, index) => `
    <div class="rank-row">
      <div class="rank-index">${index + 1}</div>
      <div>
        <div class="cell-main">${product.name}</div>
        <div class="cell-sub">${getCategoryName(product.categoryId)} · 库存 ${product.stock}</div>
      </div>
      <strong>${product.sales}</strong>
    </div>
  `).join('');
}

function renderProducts() {
  renderCategoryOptions();
  const keyword = $('#productSearch').value.trim();
  const categoryId = $('#productCategoryFilter').value || 'all';
  const selectedCategoryIds = categoryId === 'all' ? [] : [categoryId, ...getCategoryDescendantIds(categoryId)];
  const products = state.products
    .filter((product) => categoryId === 'all' || selectedCategoryIds.includes(product.categoryId))
    .filter((product) => !keyword || `${product.name}${product.description}${product.shortName}`.includes(keyword))
    .sort((a, b) => a.sort - b.sort);

  $('#productTable').innerHTML = products.map((product) => `
    <tr>
      <td>
        <div class="product-cell">
          <div class="product-thumb" style="background:${product.color}">${product.shortName}</div>
          <div>
            <div class="cell-main">${product.name}</div>
            <div class="cell-sub">${product.specs.join(' / ')}</div>
          </div>
        </div>
      </td>
      <td>${getCategoryName(product.categoryId)}</td>
      <td>${money(product.price)}</td>
      <td>${product.stock}</td>
      <td>${product.sales}</td>
      <td><span class="badge ${product.enabled ? 'on' : 'off'}">${product.enabled ? '上架' : '下架'}</span></td>
      <td>
        <div class="row-actions">
          <button class="small-btn" data-action="edit-product" data-id="${product.id}">编辑</button>
          <button class="small-btn" data-action="toggle-product" data-id="${product.id}">${product.enabled ? '下架' : '上架'}</button>
          <button class="small-btn danger" data-action="delete-product" data-id="${product.id}">删除</button>
        </div>
      </td>
    </tr>
  `).join('');
}

function renderOrders() {
  const status = $('#orderStatusFilter').value || 'all';
  const keyword = $('#orderSearch').value.trim();
  const orders = getStoreOrders()
    .filter((order) => status === 'all' || order.status === status)
    .filter((order) => {
      const content = `${order.id}${order.contactName}${order.contactPhone}${order.items.map((item) => item.name).join('')}`;
      return !keyword || content.includes(keyword);
    })
    .sort((a, b) => parseDate(b.createdAt) - parseDate(a.createdAt));

  $('#orderList').innerHTML = orders.map((order) => `
    <article class="order-card">
      <div class="order-head">
        <div>
          <div class="order-id">${order.id}</div>
          <div class="cell-sub">${order.createdAt} · ${order.store.name} · ${order.fulfillType}</div>
        </div>
        <span class="badge ${order.status === '异常订单' ? 'warn' : 'on'}">${order.status}</span>
      </div>
      <div class="order-body">
        <div class="order-items">${order.items.map((item) => `${item.name} ${item.spec} x${item.quantity}`).join('<br>')}</div>
        <div>
          <div class="cell-main">${order.contactName}</div>
          <div class="cell-sub">${order.contactPhone}</div>
          <div class="cell-sub">${order.address || '到店自取'}</div>
        </div>
        <div class="order-total">${money(order.totalAmount)}</div>
      </div>
      <div class="order-foot">
        <span class="muted">商品 ${order.totalQuantity} 件，运费 ${money(order.shippingFee)}</span>
        <select data-action="update-order-status" data-id="${order.id}">
          ${orderStatuses.map((item) => `<option value="${item}" ${item === order.status ? 'selected' : ''}>${item}</option>`).join('')}
        </select>
      </div>
    </article>
  `).join('') || '<div class="muted">暂无匹配订单</div>';
}

function renderCategories() {
  const categories = flattenCategories();
  $('#categoryList').innerHTML = categories.map((category) => {
    const siblings = state.categories
      .filter((item) => (item.parentId || '') === (category.parentId || ''))
      .sort((a, b) => a.sort - b.sort);
    const index = siblings.findIndex((item) => item.id === category.id);
    const count = getCategoryProductCount(category);
    const directCount = state.products.filter((product) => product.categoryId === category.id).length;
    const childCount = getCategoryDescendantIds(category.id).length;
    const levelText = `${category.level}级类目`;
    const parentText = category.parentId ? `上级 ${getCategoryName(category.parentId)} · ` : '';
    return `
      <div class="category-row level-${category.level}" style="--level:${category.level}">
        <div class="category-icon">${category.shortName}</div>
        <div>
          <div class="cell-main">
            <span class="category-level">${levelText}</span>${category.name}<span class="layout-pill">${layoutNames[category.layout] || '双列卡片'}</span>
          </div>
          <div class="cell-sub">${parentText}排序 ${category.sort} · ${count} 个商品${childCount ? ` · ${childCount} 个下级` : ''} · 直接归属 ${directCount} 个 · ${category.enabled ? '展示中' : '已隐藏'}</div>
        </div>
        <div class="row-actions">
          <button class="small-btn" data-action="move-category" data-id="${category.id}" data-dir="-1" ${index === 0 ? 'disabled' : ''}>上移</button>
          <button class="small-btn" data-action="move-category" data-id="${category.id}" data-dir="1" ${index === siblings.length - 1 ? 'disabled' : ''}>下移</button>
          <button class="small-btn" data-action="add-child-category" data-id="${category.id}" ${category.level >= 3 ? 'disabled' : ''}>加下级</button>
          <button class="small-btn" data-action="edit-category" data-id="${category.id}">编辑</button>
          <button class="small-btn danger" data-action="delete-category" data-id="${category.id}">删除</button>
        </div>
      </div>
    `;
  }).join('') || '<div class="muted">暂无分类</div>';
}

function renderAnnouncements() {
  $('#announcementList').innerHTML = state.announcements.slice().sort((a, b) => a.sort - b.sort).map((item) => `
    <div class="announcement-row">
      <div class="category-icon">告</div>
      <div>
        <div class="cell-main">${item.title}</div>
        <div class="cell-sub">${item.content}</div>
        <div class="cell-sub">${item.publishedAt} · ${item.scope === 'all' ? '全部门店' : '当前门店'}</div>
      </div>
      <div class="row-actions">
        <span class="badge ${item.enabled ? 'on' : 'off'}">${item.enabled ? '启用' : '停用'}</span>
        <button class="small-btn" data-action="edit-announcement" data-id="${item.id}">编辑</button>
        <button class="small-btn danger" data-action="delete-announcement" data-id="${item.id}">删除</button>
      </div>
    </div>
  `).join('');
}

function renderSettings() {
  const storeId = getActiveStoreId() === 'all' ? state.stores[0].id : getActiveStoreId();
  const store = state.stores.find((item) => item.id === storeId) || state.stores[0];
  $('#storeName').value = store.name;
  $('#storePhone').value = store.phone;
  $('#storeHours').value = store.hours;
  $('#storeDeliveryRange').value = store.deliveryRange;
  $('#storeAddress').value = store.address;
  $('#storePickupNotice').value = store.pickupNotice;
}

function render() {
  if (activeView === 'dashboard') renderDashboard();
  if (activeView === 'products') renderProducts();
  if (activeView === 'orders') renderOrders();
  if (activeView === 'categories') renderCategories();
  if (activeView === 'announcements') renderAnnouncements();
  if (activeView === 'settings') renderSettings();
}

function resetProductForm() {
  $('#productForm').reset();
  $('#productId').value = '';
  $('#productColor').value = '#ef4444';
  $('#productEnabled').checked = true;
  $('#productSales').value = 0;
  $('#productStock').value = 0;
  $('#productUnit').value = '个';
  $('#productFormTitle').textContent = '新增商品';
}

function editProduct(id) {
  const product = state.products.find((item) => item.id === id);
  if (!product) return;
  $('#productId').value = product.id;
  $('#productName').value = product.name;
  $('#productShortName').value = product.shortName;
  $('#productCategory').value = product.categoryId;
  $('#productColor').value = product.color;
  $('#productPrice').value = product.price;
  $('#productUnit').value = product.unit;
  $('#productStock').value = product.stock;
  $('#productSales').value = product.sales;
  $('#productSpecs').value = product.specs.join(',');
  $('#productDescription').value = product.description;
  $('#productEnabled').checked = product.enabled;
  $('#productFormTitle').textContent = '编辑商品';
}

function saveProduct(event) {
  event.preventDefault();
  const id = $('#productId').value || uid('p');
  const existing = state.products.find((item) => item.id === id);
  const payload = {
    id,
    name: $('#productName').value.trim(),
    shortName: $('#productShortName').value.trim(),
    categoryId: $('#productCategory').value,
    color: $('#productColor').value,
    price: Number($('#productPrice').value),
    unit: $('#productUnit').value.trim(),
    stock: Number($('#productStock').value),
    sales: Number($('#productSales').value),
    specs: $('#productSpecs').value.split(/[,，]/).map((item) => item.trim()).filter(Boolean),
    description: $('#productDescription').value.trim(),
    enabled: $('#productEnabled').checked,
    sort: existing ? existing.sort : state.products.length + 1
  };
  if (!payload.specs.length) payload.specs = ['默认'];
  if (existing) {
    Object.assign(existing, payload);
  } else {
    state.products.push(payload);
  }
  saveState();
  resetProductForm();
  renderProducts();
  showToast('商品已保存');
}

function resetCategoryForm(parentId = '') {
  $('#categoryForm').reset();
  $('#categoryId').value = '';
  renderCategoryParentOptions();
  $('#categoryParent').value = parentId;
  $('#categoryEnabled').checked = true;
  $('#categorySort').value = getNextCategorySort(parentId);
  $('#categoryFormTitle').textContent = parentId ? '新增下级分类' : '新增分类';
}

function editCategory(id) {
  const category = state.categories.find((item) => item.id === id);
  if (!category) return;
  $('#categoryId').value = category.id;
  renderCategoryParentOptions(category.id);
  $('#categoryParent').value = category.parentId || '';
  $('#categoryName').value = category.name;
  $('#categoryShortName').value = category.shortName;
  $('#categoryLayout').value = category.layout || 'grid';
  $('#categorySort').value = category.sort;
  $('#categoryEnabled').checked = category.enabled;
  $('#categoryFormTitle').textContent = '编辑分类';
}

function saveCategory(event) {
  event.preventDefault();
  const id = $('#categoryId').value || uid('c');
  const existing = state.categories.find((item) => item.id === id);
  const parentId = $('#categoryParent').value;
  const payload = {
    id,
    parentId,
    name: $('#categoryName').value.trim(),
    shortName: $('#categoryShortName').value.trim(),
    layout: $('#categoryLayout').value,
    sort: Number($('#categorySort').value) || getNextCategorySort(parentId),
    enabled: $('#categoryEnabled').checked
  };
  if (parentId) {
    const parent = state.categories.find((item) => item.id === parentId);
    if (!parent || getCategoryLevel(parent) >= 3) {
      showToast('最多支持三级分类');
      return;
    }
  }
  if (existing) {
    Object.assign(existing, payload);
  } else {
    state.categories.push(payload);
  }
  normalizeCategorySort();
  saveState();
  resetCategoryForm();
  renderCategoryOptions();
  renderCategories();
  showToast('分类已保存');
}

function getNextCategorySort(parentId = '') {
  const siblings = state.categories.filter((category) => (category.parentId || '') === parentId);
  return siblings.length ? Math.max(...siblings.map((category) => Number(category.sort) || 0)) + 1 : 1;
}

function normalizeCategorySort(parentId = null) {
  const parentIds = parentId === null
    ? Array.from(new Set(state.categories.map((category) => category.parentId || '')))
    : [parentId || ''];
  parentIds.forEach((targetParentId) => {
    state.categories
      .filter((category) => (category.parentId || '') === targetParentId)
      .sort((a, b) => a.sort - b.sort)
      .forEach((category, index) => {
        category.sort = index + 1;
      });
  });
}

function moveCategory(id, dir) {
  const category = state.categories.find((item) => item.id === id);
  if (!category) return;
  const parentId = category.parentId || '';
  const categories = state.categories
    .filter((item) => (item.parentId || '') === parentId)
    .sort((a, b) => a.sort - b.sort);
  const index = categories.findIndex((item) => item.id === id);
  const nextIndex = index + Number(dir);
  if (index < 0 || nextIndex < 0 || nextIndex >= categories.length) return;
  const currentSort = categories[index].sort;
  categories[index].sort = categories[nextIndex].sort;
  categories[nextIndex].sort = currentSort;
  normalizeCategorySort();
  saveState();
  renderCategories();
}

function resetAnnouncementForm() {
  $('#announcementForm').reset();
  $('#announcementId').value = '';
  $('#announcementEnabled').checked = true;
  $('#announcementFormTitle').textContent = '发布公告';
}

function editAnnouncement(id) {
  const item = state.announcements.find((entry) => entry.id === id);
  if (!item) return;
  $('#announcementId').value = item.id;
  $('#announcementTitle').value = item.title;
  $('#announcementContent').value = item.content;
  $('#announcementScope').value = item.scope || 'all';
  $('#announcementEnabled').checked = item.enabled;
  $('#announcementFormTitle').textContent = '编辑公告';
}

function saveAnnouncement(event) {
  event.preventDefault();
  const id = $('#announcementId').value || uid('a');
  const existing = state.announcements.find((item) => item.id === id);
  const payload = {
    id,
    title: $('#announcementTitle').value.trim(),
    content: $('#announcementContent').value.trim(),
    scope: $('#announcementScope').value,
    enabled: $('#announcementEnabled').checked,
    publishedAt: existing ? existing.publishedAt : formatNow(),
    sort: existing ? existing.sort : state.announcements.length + 1
  };
  if (existing) {
    Object.assign(existing, payload);
  } else {
    state.announcements.push(payload);
  }
  saveState();
  resetAnnouncementForm();
  renderAnnouncements();
  showToast('公告已保存');
}

function updateStore(event) {
  event.preventDefault();
  const storeId = getActiveStoreId() === 'all' ? state.stores[0].id : getActiveStoreId();
  const store = state.stores.find((item) => item.id === storeId);
  if (!store) return;
  store.name = $('#storeName').value.trim();
  store.phone = $('#storePhone').value.trim();
  store.hours = $('#storeHours').value.trim();
  store.deliveryRange = $('#storeDeliveryRange').value.trim();
  store.address = $('#storeAddress').value.trim();
  store.pickupNotice = $('#storePickupNotice').value.trim();
  state.orders.forEach((order) => {
    if (order.storeId === store.id) {
      order.store.name = store.name;
      order.store.phone = store.phone;
    }
  });
  saveState();
  renderStoreFilter();
  $('#storeFilter').value = storeId;
  showToast('门店配置已保存');
}

function handleTableAction(event) {
  const target = event.target.closest('[data-action]');
  if (!target) return;
  const { action, id, dir } = target.dataset;
  if (action === 'edit-product') editProduct(id);
  if (action === 'toggle-product') {
    const product = state.products.find((item) => item.id === id);
    product.enabled = !product.enabled;
    saveState();
    renderProducts();
  }
  if (action === 'delete-product' && confirm('确认删除该商品？')) {
    state.products = state.products.filter((item) => item.id !== id);
    saveState();
    renderProducts();
  }
  if (action === 'edit-category') editCategory(id);
  if (action === 'add-child-category') resetCategoryForm(id);
  if (action === 'move-category') moveCategory(id, dir);
  if (action === 'delete-category' && confirm('确认删除该分类？其下级分类和相关商品分类也会清空。')) {
    const deleteIds = [id, ...getCategoryDescendantIds(id)];
    state.categories = state.categories.filter((item) => !deleteIds.includes(item.id));
    state.products.forEach((product) => {
      if (deleteIds.includes(product.categoryId)) product.categoryId = '';
    });
    normalizeCategorySort();
    saveState();
    renderCategoryOptions();
    renderCategories();
  }
  if (action === 'edit-announcement') editAnnouncement(id);
  if (action === 'delete-announcement' && confirm('确认删除该公告？')) {
    state.announcements = state.announcements.filter((item) => item.id !== id);
    saveState();
    renderAnnouncements();
  }
}

function handleOrderChange(event) {
  const target = event.target;
  if (target.dataset.action !== 'update-order-status') return;
  const order = state.orders.find((item) => item.id === target.dataset.id);
  if (!order) return;
  order.status = target.value;
  if (target.value === '已完成' && !order.completedAt) order.completedAt = formatNow();
  saveState();
  renderOrders();
  showToast('订单状态已更新');
}

function exportOrders() {
  const header = ['订单号', '门店', '状态', '履约方式', '联系人', '电话', '商品', '数量', '总金额', '下单时间'];
  const rows = getStoreOrders().map((order) => [
    order.id,
    order.store.name,
    order.status,
    order.fulfillType,
    order.contactName,
    order.contactPhone,
    order.items.map((item) => `${item.name}/${item.spec}x${item.quantity}`).join(';'),
    order.totalQuantity,
    order.totalAmount,
    order.createdAt
  ]);
  const csv = [header, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n');
  const blob = new Blob([`\ufeff${csv}`], { type: 'text/csv;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `orders-${Date.now()}.csv`;
  link.click();
  URL.revokeObjectURL(link.href);
}

function initFilters() {
  $('#orderStatusFilter').innerHTML = [
    '<option value="all">全部状态</option>',
    ...orderStatuses.map((status) => `<option value="${status}">${status}</option>`)
  ].join('');
}

function bindEvents() {
  $('#loginForm').addEventListener('submit', handleLogin);
  $('#logoutBtn').addEventListener('click', logout);
  $$('.nav-item').forEach((item) => item.addEventListener('click', () => setView(item.dataset.view)));
  $('#storeFilter').addEventListener('change', () => {
    state.activeStoreId = getActiveStoreId();
    saveState();
    render();
  });
  $('#exportOrdersBtn').addEventListener('click', exportOrders);
  $('#resetDataBtn').addEventListener('click', () => {
    if (!confirm('确认重置为演示数据？本地修改会清空。')) return;
    state = clone(seedState);
    saveState();
    renderStoreFilter();
    renderCategoryOptions();
    render();
    showToast('演示数据已重置');
  });

  $('#productSearch').addEventListener('input', renderProducts);
  $('#productCategoryFilter').addEventListener('change', renderProducts);
  $('#productForm').addEventListener('submit', saveProduct);
  $('#newProductBtn').addEventListener('click', resetProductForm);
  $('#productTable').addEventListener('click', handleTableAction);

  $('#orderStatusFilter').addEventListener('change', renderOrders);
  $('#orderSearch').addEventListener('input', renderOrders);
  $('#orderList').addEventListener('change', handleOrderChange);
  $('#categoryForm').addEventListener('submit', saveCategory);
  $('#addRootCategoryBtn').addEventListener('click', () => resetCategoryForm());
  $('#categoryParent').addEventListener('change', () => {
    if (!$('#categoryId').value) $('#categorySort').value = getNextCategorySort($('#categoryParent').value);
  });
  $('#newCategoryBtn').addEventListener('click', () => resetCategoryForm());
  $('#categoryList').addEventListener('click', handleTableAction);

  $('#announcementForm').addEventListener('submit', saveAnnouncement);
  $('#newAnnouncementBtn').addEventListener('click', resetAnnouncementForm);
  $('#announcementList').addEventListener('click', handleTableAction);
  $('#storeForm').addEventListener('submit', updateStore);
}

function init() {
  renderStoreFilter();
  initFilters();
  renderCategoryOptions();
  resetProductForm();
  resetCategoryForm();
  resetAnnouncementForm();
  bindEvents();
  setView('dashboard');
  setAuthVisible(isAuthenticated());
}

init();
