# 筑野 · Habitat

装修之前，先走进自己的设计看看。筑野是一款可在电脑浏览器中离线运行的 3D 家居建造游戏。源码公开，可按 [MIT + No Claude 1.0](LICENSE) 免费使用。

**[下载 v1.0.0 可玩版 ZIP](https://github.com/111jc/Zhuye/releases/download/v1.0.0/Zhuye-v1.0.0-offline.zip)**　·　[所有版本](https://github.com/111jc/Zhuye/releases)　·　[玩法指南](怎么玩.md)

下载带有 `offline` 的压缩包，完整解压，双击 **index.html**。建议使用开启硬件加速的 Edge 或 Chrome，支持 WebGL 2。无需安装 Node.js。GitHub 自动生成的 Source code 压缩包供开发使用。

![栖木小院与游戏工具栏](docs/home.png)

## 从毛坯房开始

1. 在户型库里挑选庭院平房、现代平层、多层别墅或美式住宅，共 40 套。也可以导入户型图片，用两点校准比例后手动描墙。
2. 选择本层快装，或切到手动模式布管、排电线、贴砖、刷漆、固定吊顶。
3. 从 338 个商品及建材条目里选家具、灯具和植物。按 R 旋转，按住 Shift 连续放置。
4. 点击漫游，使用 WASD 行走，F 切换自由相机，H 隐藏界面，P 拍照。

![第一人称室内视角](docs/interior.png)

进度保存在当前浏览器。移动文件或更新游戏前，请在保存菜单里导出 JSON 存档，再到新版本导入。游戏内采购只扣虚拟预算。[价格参考](建材参考.md)和施工模拟仅供游戏体验。

## 从源码构建

建议 Node.js 22 或以上，在仓库根目录运行

```sh
npm ci
npm test
npm run build
npm run package
```

构建产物是根目录的 `index.html`。发行压缩包和 SHA-256 校验文件位于 `dist/`。在安装了 Edge 的 Windows 电脑上还可运行 `npm run smoke`，再运行 `node qa/actions.mjs` 测试施工和存档。

## 许可

原创代码和资源按 [MIT + NO CLAUDE License（MITNC-1.0）](LICENSE) 提供。该许可包含针对特定主体的排除条款，与标准 MIT 不同。请在使用和再分发前阅读完整条款。Three.js、Lucide 等第三方材料保留[各自许可](第三方许可.txt)。
