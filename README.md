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
- 🧩 **几何标记工具 (Geometric Marking Tools)**：支持标点、圆心/焦点显示、几何标记与辅助标注。
  Supports marks, center/focus display, geometric marking, and helper annotations.
- 💻 **极简几何 DSL (Minimalist Geometry DSL)**：支持 `A to B;`、`cent(AB -> C);`、`isc(...)`、`tri(ABC)` 等指令与嵌套调用。
  Supports `A to B;`, `cent(AB -> C);`, `isc(...)`, `tri(ABC)`, and nested calls.
- 🖌️ **多种笔刷与橡皮 (Multiple Brushes & Erasers)**：钢笔、毛笔、油画刷、马克笔、铅笔；对象橡皮与细节橡皮分层擦除。
  Pen, brush, oil, marker, pencil; object eraser and detail eraser with layered erasing.
- 🎨 **极光玻璃 UI (Aurora Glass UI)**：可选蓝绿紫极光渐变与磨砂玻璃质感。
  Optional blue-green-purple aurora gradients and frosted glass.
- 🌊 **液体工具过渡 (Liquid Tool Transition)**：切换工具时，极光高亮像液体一样流动到新工具。
  When switching tools, the aurora highlight flows like liquid to the new tool.
- 🧰 **Dock 工具栏与下拉菜单 (Dock Toolbar & Dropdown Menus)**：工具栏分组收纳，下拉菜单在选定工具或切换工具时才关闭。
  Grouped toolbar with dropdown menus that stay open until a tool is selected or changed.
- 📱 **移动端触控与防误触 (Mobile Touch & Palm Rejection)**：触控笔优先、大面积触摸拦截、双指缩放、多点触控分流。
  Pen-first input, palm-area touch rejection, pinch zoom, and multi-touch routing.
- 🗂️ **多画布库 (Multi-Canvas Library)**：支持画布库、画布切换、缩略图、自动保存与离线缓存。
  Supports canvas libraries, page switching, thumbnails, auto-save, and offline cache.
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
- **交互与触控 (Interaction & Touch)**: pointerType 分流、大面积触摸拦截、双指缩放、笔优先。
  pointerType routing, palm-area touch rejection, pinch zoom, pen-first input.
- **UI 与动效 (UI & Motion)**: 极光玻璃、液体工具过渡、Dock 工具栏、下拉菜单状态机。
  Aurora Glass, liquid tool transition, Dock toolbar, dropdown state machine.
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
- `B` 任意曲线 / Curve
- `L` 直线 / Line
- `T` 文字 / Text
- `M` 几何标点 / Mark
- `G` 角度约束 / Angle Constraint
- `Z` 对象橡皮 / Object Eraser
- `N` 细节橡皮 / Detail Eraser
- `Ctrl/Cmd + Z` 撤销 / Undo
- `Ctrl/Cmd + Y` 重做 / Redo

---

<div align="center">
<i>Created by a 48-36+72-(32*4)-year-old indie developer. Of course, I will grow up.</i>
<br>
<i>由一位 48-36+72-(32*4) 岁的独立开发者创造。当然，我是会长大的。</i>
</div>

This project was developed with the assistance of Artificial Intelligence (AI).
此项目使用了AI（人工智能）进行辅助创作。
