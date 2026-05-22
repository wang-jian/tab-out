# Tab Out

**管好你的每一个标签页。**

[English](README.md)

Tab Out 是一款 Chrome 扩展，用新标签页替换默认空白页，把当前打开的所有标签按网站分组展示。Gmail、X、LinkedIn 等首页会单独归到 **Homepages** 分组。关闭标签时带有音效和 confetti 动画。

无需服务器、无需账号、不调用外部 API，纯本地扩展。

> **Fork 说明：** 本项目 fork 自 [zarazhangrui/tab-out](https://github.com/zarazhangrui/tab-out)，感谢原作者。本 fork 在原有能力上增加了：标签栏排序、打开时长、全局搜索、域名占比可视化等。

**仓库地址：** https://github.com/wang-jian/tab-out

---

## 功能一览

![Tab Out 仪表盘 — 域名占比、搜索、分组标签与打开时长](docs/dashboard.png)

| 截图中的区域 | 作用 |
| ------------ | ---- |
| **Tab share by domain** | 堆叠色条 + 列表，一眼看出哪些网站占用了最多标签（数量与百分比） |
| **Search tabs** | 按标题或 URL 搜索所有窗口中的标签；按 `/` 快速聚焦搜索框 |
| **Open tabs 卡片** | 按域名分组，显示 favicon、标题、已打开时长（如 `8 hrs`） |
| **Sort / Close** | 在当前窗口按网站重排标签栏，或批量关闭 |

**基础功能**

- **一屏看清所有标签** — 网格布局，按域名分组
- **Homepages 分组** — Gmail 收件箱、X 首页、YouTube、LinkedIn、GitHub 首页等单独成组
- **有仪式感的关闭** — 音效 + confetti
- **重复页检测** — 同一 URL 多开时提示，可一键去重
- **点击跳转** — 跨窗口激活对应标签，不额外新开页
- **稍后处理** — 关闭前可先加入本地清单
- **localhost 分组** — 显示端口号，区分本地项目
- **可展开分组** — 默认展示 8 个，其余通过「+N more」展开

**本 fork 新增**

- **Sort tabs in this window** — 一键将**当前窗口**内未固定标签按域名排在一起（与仪表盘分组规则一致；固定标签不动）
- **打开时长** — 每个标签显示已打开多久（如 `8 hrs`），按 tabId 本地记录，重启浏览器后仍保留
- **全局搜索** — 搜索所有窗口中的标签；`/` 聚焦搜索框；点击结果直接跳转
- **Tab share by domain** — 顶部堆叠条 + 域名列表，直观看到标签「被谁占满」

**隐私与技术**

- **100% 本地** — 数据不离开本机
- **纯 Chrome 扩展** — 无 Node、无 npm、加载即用

> **维护说明：** 每次新增或改动面向用户的功能时，请同步更新 [README.md](README.md)、本文件，并在 `docs/` 下更新或补充截图，保持文档与产品一致。

---

## 用编程助手安装

把本仓库发给 Claude Code、Codex 等助手，说 **「install this」**：

```
https://github.com/wang-jian/tab-out
```

约 1 分钟可完成加载扩展的步骤说明。

---

## 手动安装

**1. 克隆仓库**

```bash
git clone https://github.com/wang-jian/tab-out.git
cd tab-out
```

**2. 加载扩展**

1. 打开 Chrome，访问 `chrome://extensions`
2. 打开右上角 **开发者模式**
3. 点击 **加载已解压的扩展程序**
4. 选择仓库中的 `extension/` 文件夹

**3. 打开新标签页**

即可看到 Tab Out 仪表盘。

修改代码后，需在 `chrome://extensions` 中点击 Tab Out 卡片上的 **重新加载** 才会生效。

---

## 使用流程

```
打开新标签页
  -> 按域名分组展示所有标签
  -> 顶部查看各域名标签占比
  -> 用 / 或搜索框快速定位标签
  -> Homepages 单独成组
  -> 每个标签显示已打开时长
  -> 「Sort tabs in this window」整理当前窗口标签栏顺序
  -> 点击标题跳转到对应标签
  -> 批量关闭整组（音效 + confetti）
  -> 可先「稍后处理」再关闭
```

所有逻辑均在扩展内完成；稍后处理列表与打开时间戳保存在 `chrome.storage.local`。

---

## 技术栈

| 项目     | 方案                          |
| -------- | ----------------------------- |
| 扩展     | Chrome Manifest V3            |
| 存储     | chrome.storage.local          |
| 音效     | Web Audio API（无音频文件）   |
| 动画     | CSS 过渡 + JS confetti 粒子   |

---

## 许可证

MIT

---

Built by [wjian84](https://github.com/wang-jian/tab-out)
