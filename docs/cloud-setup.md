# 微信云开发接入说明

## 1. 配置云环境

1. 在微信开发者工具中开通云开发环境。
2. 复制环境 ID，替换 `utils/config.js` 中的 `YOUR_CLOUD_ENV_ID`。
3. 重新编译小程序，`app.js` 会自动执行 `wx.cloud.init`。

## 2. 需要创建的数据库集合

建议先创建这些集合：

- `stores`：门店信息
- `announcements`：公告
- `categories`：商品分类
- `products`：商品
- `orders`：订单
- `resaleItems`：退坑回血/寄售信息

公共读集合可设置为“所有用户可读，仅管理员可写”：

- `stores`
- `announcements`
- `categories`
- `products`

业务写集合建议仅云函数读写：

- `orders`
- `resaleItems`

## 3. 云函数

当前项目已添加这些云函数：

- `shopData`：读取门店、公告、分类、商品。
- `orderService`：创建订单、查询订单列表、查询订单详情、取消订单。
- `resaleService`：提交寄售信息、查询寄售列表。
- `userService`：获取当前用户 openid。
- `seedShopData`：写入首批门店、公告、分类、商品测试数据。

在微信开发者工具中右键每个云函数目录，选择“上传并部署：云端安装依赖”。

## 4. 初始化测试数据

部署 `seedShopData` 后，在云开发控制台或开发者工具里调用一次该云函数。它会清空并重建：

- `stores`
- `announcements`
- `categories`
- `products`

注意：这个函数会删除上述集合中的现有数据，只适合开发初始化，不要在正式运营数据上随意调用。

## 5. 当前小程序端调用策略

小程序端采用“云端优先，本地兜底”：

- 已配置云环境时，商品、公告、订单、寄售会优先走云函数。
- 云环境未配置或调用失败时，页面继续使用本地 mock 数据和本地缓存，便于开发调试。

## 6. 后续线上化待办

- 接入微信支付，把 `checkout` 的模拟支付改为真实支付回调后创建订单。
- 给店员端/老板端增加角色权限，订单处理和商品管理都走云函数鉴权。
- 寄售图片已通过 wx.cloud.uploadFile 上传到云存储；商品图片后续也建议迁移到云存储 fileID。
- 补库存扣减和并发校验，避免超卖。

## 7. 云存储

当前寄售页会把用户选择的图片上传到云存储路径 `resale/` 下，并把返回的 `fileID` 保存到 `resaleItems.imagePath`。商品图片目前仍使用本地静态资源，正式运营建议迁移到云存储或 CDN。

## 8. 订单安全

`orderService` 会使用 `cloud.getWXContext().OPENID` 写入 `_openid`，并在订单列表、详情、取消时按 `_openid` 查询。顾客端只能看到自己的订单。店员端和老板端的跨用户订单管理需要单独的管理员云函数和角色表。

