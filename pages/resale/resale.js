const cloudApi = require('../../utils/cloud');

const CATEGORY_STORE = '店内寄售';
const CATEGORY_SELF = '自由出物';
const CATEGORY_RECYCLE = '代售回收';

const publicConsignments = [
  {
    id: 'public_001',
    owner: 'other',
    name: '吧唧散货套组',
    category: CATEGORY_SELF,
    price: 32,
    contact: '到店咨询',
    status: '已上架',
    note: '轻微使用痕迹，适合补款收集。',
    imagePath: '',
    createdAt: '2026-06-16 15:20'
  },
  {
    id: 'public_002',
    owner: 'other',
    name: '亚克力立牌闲置',
    category: CATEGORY_STORE,
    price: 45,
    contact: '到店咨询',
    status: '已上架',
    note: '店内已验货，可到店查看。',
    imagePath: '',
    createdAt: '2026-06-16 16:05'
  }
];

function loadSelfItems() {
  const items = wx.getStorageSync('resaleItems') || [];
  return items.filter((item) => item.owner === 'self');
}

function loadPublicItems() {
  const userItems = wx.getStorageSync('resaleItems') || [];
  const publicUserItems = userItems.filter((item) => item.owner !== 'self' && item.status === '已上架');
  return publicUserItems.concat(publicConsignments);
}

function loadPublicItemsOnline() {
  return cloudApi.getResaleItems().then((result) => {
    if (result && result.ok && Array.isArray(result.data)) {
      return result.data.concat(publicConsignments);
    }
    return loadPublicItems();
  });
}

function saveItems(items) {
  wx.setStorageSync('resaleItems', items);
}

function formatDate(date) {
  const pad = (value) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function createEmptyForm(category) {
  return {
    name: '',
    category,
    price: '',
    contact: '',
    note: '',
    imagePath: ''
  };
}

function makeCloudImagePath(item) {
  return 'resale/' + item.id + '-' + Date.now() + '.jpg';
}

Page({
  data: {
    activeMode: 'sell',
    items: [],
    form: createEmptyForm(CATEGORY_STORE),
    categoryOptions: [CATEGORY_STORE, CATEGORY_SELF, CATEGORY_RECYCLE],
    needImage: true,
    needAudit: true,
    showStoreTip: true,
    submitting: false
  },

  onLoad() {
    this.refreshList();
  },

  switchMode(event) {
    const activeMode = event.currentTarget.dataset.mode;
    this.setData({ activeMode });
    if (activeMode === 'list') this.refreshList();
  },

  onInput(event) {
    const field = event.currentTarget.dataset.field;
    const form = Object.assign({}, this.data.form, { [field]: event.detail.value });
    this.setData({ form });
  },

  chooseCategory(event) {
    const category = event.currentTarget.dataset.value;
    const form = Object.assign({}, this.data.form, { category });
    this.setData({
      form,
      needImage: category === CATEGORY_STORE || category === CATEGORY_SELF,
      needAudit: category === CATEGORY_STORE,
      showStoreTip: category === CATEGORY_STORE
    });
  },

  chooseImage() {
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempFile = res.tempFiles && res.tempFiles[0];
        if (!tempFile) return;
        const form = Object.assign({}, this.data.form, { imagePath: tempFile.tempFilePath });
        this.setData({ form });
      }
    });
  },

  removeImage() {
    const form = Object.assign({}, this.data.form, { imagePath: '' });
    this.setData({ form });
  },

  submitRecovery() {
    if (this.data.submitting) return;

    const form = this.data.form;
    const name = form.name.trim();
    const contact = form.contact.trim();
    const price = Number(form.price);

    if (!name || !contact || !price) {
      wx.showToast({ title: '请补全回血信息', icon: 'none' });
      return;
    }
    if (this.data.needImage && !form.imagePath) {
      wx.showToast({ title: '请上传物品图片', icon: 'none' });
      return;
    }

    const status = form.category === CATEGORY_STORE ? '待审核' : '已上架';
    const defaultNote = form.category === CATEGORY_STORE
      ? '已提交店内寄售申请，请到店提交需要出的谷子，店员确认后通过审核。'
      : '用户已自行发布出物信息。';
    const item = {
      id: 'r_' + Date.now(),
      owner: 'self',
      name,
      category: form.category,
      price: Number(price.toFixed(2)),
      contact,
      status,
      note: form.note.trim() || defaultNote,
      imagePath: form.imagePath,
      createdAt: formatDate(new Date())
    };
    const items = loadSelfItems();
    items.unshift(item);
    saveItems(items);

    this.setData({ submitting: true });
    cloudApi.uploadFile(item.imagePath, makeCloudImagePath(item))
      .then((fileID) => cloudApi.submitResaleItem(Object.assign({}, item, { imagePath: fileID })))
      .then(() => loadPublicItemsOnline())
      .then((list) => {
        this.setData({
          form: createEmptyForm(form.category),
          items: list,
          activeMode: 'sell'
        });
        wx.showToast({ title: '已提交', icon: 'success' });
      })
      .then(() => {
        this.setData({ submitting: false });
      })
      .catch(() => {
        this.setData({ submitting: false });
        wx.showToast({ title: '提交失败，请重试', icon: 'none' });
      });
  },

  refreshList() {
    loadPublicItemsOnline().then((items) => {
      this.setData({ items });
    });
  }
});

