<div align="center">

# ChalkLine Sketch · The Rhythm of Geometry 🎵
# ChalkLine Sketch · 几何的律动 🎵

[![Version](https://img.shields.io/badge/Version-2.4.4-blueviolet?style=flat-square)](https://github.com/Ortosta-LieF/chalkline/releases)
[![PWA](https://img.shields.io/badge/PWA-Ready-success?style=flat-square)](#)
[![Zero Dependencies](https://img.shields.io/badge/Dependencies-0-ff69b4?style=flat-square)](#)
[![AI Assisted](https://img.shields.io/badge/AI_Assisted-Yes-blueviolet?style=flat-square)](#)

> "几何不是静止的线条，它是万物运转的律动。"
> "Geometry is not static lines, it's the rhythm of the universe."

</div>

**ChalkLine** 是一款纯前端、零依赖、支持动态参数化驱动的矢量几何画板。专为数学作图、几何证明和极客板书设计。
**ChalkLine** is a pure front-end, zero-dependency vector geometry board with dynamic parametric driving. Designed for mathematical plotting, geometric proofs, and geeky blackboard notes.

🔗 **在线体验 / Live Demo**: [https://www.chalkline.ink](https://www.chalkline.ink)

---

## ✨ 核心特性 / Core Features

- 🎯 **智能几何求交 (Smart Geometric Intersection)**：内置圆锥曲线求交算法，交点自动吸附并支持极角排序防互换。
  Built-in conic intersection algorithms, auto-snapping with polar-angle sorting to prevent swapping.
- 📐 **精确角度约束 (Precise Angle Constraint)**：选中两条直线输入度数，图形瞬间丝滑旋转。
  Select two lines and input the degrees to rotate the shape smoothly.
- 🔄 **DAG 动态依赖引擎 (DAG Dynamic Dependency Engine)**：基于有向无环图构建。拖动动点，所有级联图形（线、圆、切点）实时联动重算。
  Built on a Directed Acyclic Graph. Drag a dynamic point, and all cascaded shapes recalculate in real-time.
- 💻 **极简几何 DSL (Minimalist Geometry DSL)**：支持输入 `A to B;` 等极简代码，自动作图。
  Supports minimalist scripts like `A to B;` for automatic plotting.
- ✨ **极光玻璃 UI (Aurora Glass UI)**：可选开启蓝绿紫极光渐变的磨砂玻璃质感，视觉极致享受。
  Optional frosted glass texture with blue-green-purple aurora gradients for an ultimate visual experience.
- 🌍 **全站双语支持 (Full Bilingual Support)**：一键无缝切换中英文界面。
  Seamlessly switch between Chinese and English interfaces.
- 🔒 **绝对隐私 (Absolute Privacy)**：纯前端本地运行，无云端同步。你的每一个灵感，都只属于你。
  Pure front-end local execution, no cloud sync. Every inspiration belongs only to you.

---

## 🛠️ 技术栈 / Tech Stack

未使用任何第三方库，完全依靠原生 Web 技术手搓实现：
No third-party libraries used, entirely handcrafted with native Web technologies:

- **渲染引擎 (Rendering Engine)**: HTML5 Canvas 2D + Custom Matrix Transforms
- **几何计算 (Geometry Computation)**: 手写线段求交、圆锥曲线联立求交、牛顿迭代法精修。
  Handwritten segment intersection, conic intersection, Newton's method for refinement.
- **依赖架构 (Architecture)**: DAG 依赖树级联更新、极角取余防互换排序。
  DAG dependency tree cascaded updates, polar angle modulo sorting.
- **数据持久化 (Persistence)**: LocalStorage + File System Access API (`.chalk` 格式)
- **PWA 离线缓存 (PWA Cache)**: Service Worker + manifest.json

---

## 🚀 快速开始 / Quick Start

**在线使用 / Online**
直接访问 / Visit [www.chalkline.ink](https://www.chalkline.ink)

**本地运行 / Local**
1. 克隆本仓库 / Clone this repo: `git clone https://github.com/Ortosta-LieF/chalkline.git`
2. 双击打开 / Double-click `index.html`

---

## ⌨️ 快捷键 / Shortcuts

- `V` 选择 / Select
- `H` 手形拖动 / Pan
- `T` 文字 / Text
- `M` 几何标点 / Mark
- `G` 角度约束 / Angle Constraint
- `Ctrl/Cmd + Z` 撤销 / Undo

---

<div align="center">
<i>Created by a 48-36+72-(32*4)-year-old indie developer. Of course, I will grow up.</i>
<br>
<i>由一位 48-36+72-(32*4) 岁的独立开发者创造。当然，我是会长大的。</i>
</div>


This project was developed with the assistance of Artificial Intelligence (AI).
此项目使用了AI（人工智能）进行辅助创作。
