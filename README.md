# ChalkLine · 极简矢量几何画板 🖍️

> “这不仅仅是一个画板，这是一把为数学与几何而生的精准工具。”

**ChalkLine** 是一款纯前端、零依赖的矢量绘图应用。专为数学作图、几何证明和极客板书设计。无需注册，打开即用，所有数据100%保留在本地。

🔗 **在线体验**：[https://www.chalkline.ink](https://www.chalkline.ink)

---

## ✨ 核心特性 (Features)

- 🎯 **智能几何求交**：内置圆锥曲线与直线求交算法。线段相交、直线与圆相切，交点自动精准识别并支持一键打上几何标记。
- 📐 **精确角度约束**：选中两条直线，直接输入度数，图形瞬间围绕交点丝滑旋转到完美夹角。
- 🖋️ **五种仿生笔刷**：基于速度与压感的动态宽度计算，提供从凌厉的钢笔到自带出锋的毛笔，板书作图也能充满艺术感。
- 💾 **专属 `.chalk` 无损格式**：像保存工程文件一样保存你的画作，支持本地文件双向绑定自动保存，并可通过文件无损分享。
- 🔒 **绝对隐私**：纯前端本地运行，无云端同步。你的每一个灵感，都只属于你。
- 📱 **PWA 支持**：支持离线访问，可像原生 App 一样添加到手机或电脑桌面。

## 🛠️ 技术栈 (Tech Stack)

本项目**未使用任何第三方框架或库**，完全依靠原生 Web 技术手搓实现：

- **渲染引擎**：HTML5 Canvas 2D + 自定义矩阵变换 (Matrix Transforms)
- **几何计算**：手写线段求交、点线距、隐式方程（二次型）圆锥曲线联立求交、牛顿迭代法精修交点。
- **笔刷平滑**：Chaikin 曲线细分算法 + 二次贝塞尔曲线 (Quadratic Bezier) 拟合。
- **架构设计**：基于离线画布层 (`Offscreen Canvas`) 的局部擦除机制 (Destination-out)。
- **数据持久化**：`LocalStorage` + `File System Access API`。
- **PWA 离线缓存**：`Service Worker` + `manifest.json`。

## 🚀 快速开始 (Quick Start)

**方法一：在线使用**
直接访问 [www.chalkline.ink](https://www.chalkline.ink) 即可开始创作。

**方法二：本地运行**
1. 克隆本仓库：`git clone https://github.com/Ortosta-LieF/chalkline.git`
2. 双击打开 `index.html` 即可在浏览器中离线运行。

## ⌨️ 快捷键 (Shortcuts)

- `V` 选择 / `H` 手形拖动 / `B` 任意曲线 / `T` 文字
- `L` 直线 / `P` 平行线 / `X` 垂直线 / `M` 几何标点 / `G` 角度约束
- `1~8` 切换不同几何图形（三角形、矩形、正方形、菱形等）
- `Ctrl/Cmd + Z` 撤销 / `Ctrl/Cmd + Y` 重做

---
*Created by a 48-36+72-(24*3)-year-old indie developer.当然，我是会长大的*

<br>
<hr>
<br>

# ChalkLine · Minimalist Vector Geometry Board 🖍️

> "Not just a drawing board, but a precise tool built for mathematics and geometry."

**ChalkLine** is a pure front-end, zero-dependency vector drawing application. Designed for mathematical plotting, geometric proofs, and geeky blackboard notes. No registration required, ready to use out of the box, with 100% of data kept locally.

🔗 **Live Demo**: [https://www.chalkline.ink](https://www.chalkline.ink)

---

## ✨ Core Features

- 🎯 **Smart Geometric Intersection**: Built-in intersection algorithms for conics and lines. Automatically identifies intersections and tangent points, supporting one-click geometric markers.
- 📐 **Precise Angle Constraint**: Select two lines and input the degrees; the shape smoothly rotates around the intersection to the perfect angle instantly.
- 🖋️ **5 Bio-inspired Brushes**: Dynamic width calculation based on speed and pressure. From sharp pens to tapered brushes, making diagrams artistic.
- 💾 **Exclusive `.chalk` Lossless Format**: Save your artwork like a project file. Supports local file auto-save binding and lossless sharing.
- 🔒 **Absolute Privacy**: Pure front-end local execution, no cloud sync. Every inspiration of yours belongs only to you.
- 📱 **PWA Support**: Offline access supported, can be added to your phone or PC desktop like a native App.

## 🛠️ Tech Stack

Built with **zero third-party frameworks or libraries**, entirely using native Web technologies:

- **Rendering Engine**: HTML5 Canvas 2D + Custom Matrix Transforms.
- **Geometry Computation**: Handwritten segment intersection, point-to-line distance, conic implicit equation intersection, Newton's method for intersection refinement.
- **Brush Smoothing**: Chaikin curve subdivision algorithm + Quadratic Bezier fitting.
- **Architecture**: Local erasing mechanism based on Offscreen Canvas (`Destination-out` composite operation).
- **Persistence**: `LocalStorage` + `File System Access API`.
- **PWA Cache**: `Service Worker` + `manifest.json`.

## 🚀 Quick Start

**Method 1: Online**
Visit [www.chalkline.ink](https://www.chalkline.ink) directly to start creating.

**Method 2: Local**
1. Clone this repo: `git clone https://github.com/Ortosta-LieF/chalkline.git`
2. Double-click `index.html` to run offline in your browser.

## ⌨️ Shortcuts

- `V` Select / `H` Pan / `B` Curve / `T` Text
- `L` Line / `P` Parallel / `X` Perpendicular / `M` Mark / `G` Angle
- `1~8` Switch shapes (Triangle, Rectangle, Square, Rhombus, etc.)
- `Ctrl/Cmd + Z` Undo / `Ctrl/Cmd + Y` Redo

---
*Created by a 48-36+72-(24*3)-year-old indie developer.Of course, I will grow up.*
