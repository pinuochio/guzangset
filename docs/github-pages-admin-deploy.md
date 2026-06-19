# GitHub Pages 部署后台

这个项目已经配置了 GitHub Actions，会把 `admin` 目录发布成 GitHub Pages 站点。

## 部署步骤

1. 在 GitHub 新建一个仓库。
2. 把本项目代码上传到仓库的 `main` 或 `master` 分支。
3. 打开仓库的 `Settings`。
4. 进入 `Pages`。
5. 在 `Build and deployment` 里把 `Source` 选择为 `GitHub Actions`。
6. 回到 `Actions`，运行或等待 `Deploy admin to GitHub Pages` 工作流完成。
7. 部署完成后，后台地址通常是：

```text
https://你的GitHub用户名.github.io/仓库名/
```

如果仓库名是 `你的GitHub用户名.github.io`，地址通常是：

```text
https://你的GitHub用户名.github.io/
```

## 登录账号

```text
账号：admin
密码：guzang123456
```

## 注意

当前登录校验写在前端文件里，只适合临时管理或演示。部署到公网后，懂技术的人仍然能从源码里看到账号密码。正式使用建议再加服务器端鉴权或把后台放到带访问密码的服务后面。