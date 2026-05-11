📁 星尘麻糬 (Stardust Mochi) - AI 协同交接文档

To 接手的 AI：
你好！当你读取到这份文档时，你将接手「星尘麻糬」项目。这是一款基于 React 开发的极简、治愈系 Web 电子宠物游戏。请仔细阅读以下架构和设计规范，以确保后续的代码迭代符合最初的“零焦虑、非人化”设计哲学。

一、 项目概述与命名 (Project Identity)

项目名称： 星尘麻糬 (Stardust Mochi)

项目定位： 一款慢节奏、黑盒驱动、纯 CSS 渲染的治愈系 Web 电子宠物。

核心哲学 (Golden Rules)：

非人化 (Non-Human)： 绝对不要出现人类的四肢、眼睛或语言。只用 CSS 形变和颜文字 (Kaomoji) 表达情绪。

零焦虑 (Zero Anxiety)： 宠物永远不会死亡。数值降到最低只会进入“沉睡”或“闹别扭”状态，等待玩家救援。没有惩罚机制。

黑盒涌现 (Blackbox Emergence)： 表面的互动会潜移默化改变隐藏性格，隐藏性格决定宠物的行为反馈。不要让玩家看到具体的性格数值。

二、 需求设计文档 (PRD)

2.1 核心数值系统

系统分为“表层状态”和“深层黑盒”两部分。

表层数值 (可见, 0-100)：

hunger (饱腹)：随时间下降。过低会“饿得发青闹别扭”。喂食恢复。

energy (精力)：随时间下降。过低会“强制睡觉”。玩耍/探险消耗，睡觉恢复。

mood (心情)：随环境和互动变化。太低会变紫。抚摸/玩耍恢复。

clean (清洁)：随时间下降。过低会“沾满灰尘”。洗澡恢复。

深层黑盒数值 (不可见, 0-100)：

trust (信任)：决定抚摸收益、是否靠近屏幕边缘。

curiosity (好奇心)：决定平时游荡的频率、冒气泡的频率、探险带回的物品。

laziness (慵懒度)：决定自然精力的消耗速度（越懒掉越慢）、是否拒绝互动、战败/战斗中睡着的概率。

fitness (体能)：决定特训的成功率、出征打仗的胜率。

2.2 核心互动模块

日常互动 (喂食/抚摸/玩耍/清理/关灯)： 基于多因子反应引擎。例如：极度慵懒时喂食，它会躺着变成面饼吸取食物。

特训 (举方糖)： QTE 连点玩法。失败无惩罚（麻糬会把方糖当床睡）。

出征 (世界大战)： 自动化战斗。两坨软体生物互相推挤。胜负取决于 fitness，若 laziness 过高会触发“和平共眠”结局。

探险 (放置玩法)： 消耗大量精力，离开屏幕一段时间后返回，根据性格生成不同游记文本。

三、 美术与表现规范 (Art Guidelines)

详细内容请参见独立的 mochi_art_style_guide.md 文件。

渲染方式： 纯 CSS 驱动，不使用任何外部图片资产 (除 Lucide UI 图标外)。

动画核心： 利用 CSS border-radius 的 8 值语法 (x x x x / y y y y) 配合 @keyframes 实现交替挤压、拉伸的有机流体感。

色彩系统： Tailwind CSS 100~400 色阶的马卡龙低饱和度色系（樱花粉、抹茶绿、灰泥色等）。严禁使用高饱和度霓虹色。

情绪表达： 全角颜文字，如 ( • ω • ), ( Ò 皿 Ó ), ( ˘ ▽ ˘ )。

四、 技术架构文档 (Tech Specs)

4.1 技术栈

框架： React (目前采用单文件 App.jsx 架构便于快速预览和编译)。

样式： Tailwind CSS (原子化 CSS) + 原生 CSS 动画 (注入在 <style> 标签中)。

图标： lucide-react。

4.2 核心代码逻辑机制

状态管理： * 表层状态使用 useState (触发 UI 重新渲染)。

黑盒状态使用 useRef (如 hiddenStats.current.laziness)，以避免高频无关渲染。

主循环 (Game Loop)：

使用 useEffect + setInterval 实现。

当前 Tick Rate 为 3000ms (3秒)。

多因子反应引擎 (Reaction Engine)：

函数 executeAction(actionType)。

根据 actionType 评估 stats 和 hiddenStats 的组合，返回特定的表现状态 (如 melting, eating, dirty_sulking) 和对应的文案。

4.3 待办事项与重构建议 (Next AI Roadmap)

后续接手的 AI 可以考虑以下工程化和功能迭代：

组件拆分： 目前代码全部集中在 App.jsx，可将其拆分为 MochiEntity.jsx, ControlPanel.jsx, WarSystem.jsx, GameLoopHook.js。

持久化存储： 接入 localStorage 或云端数据库，让用户的麻糬数据可以保存。

音效接入： 引入简单的 Web Audio API，加入“吧唧嘴”、“呼噜呼噜”和“弹跳”的轻微音效。

更多物种与招式： 扩充 SPECIES 数组中的怪物类型和 moves 动画库。

五、 项目启动方式 (Getting Started)

本项目为标准的 React (Vite/CRA) 项目结构。

5.1 依赖安装

请确保 package.json 中包含以下核心依赖：

{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "lucide-react": "^0.263.1",
    "tailwindcss": "^3.3.0"
  }
}


5.2 运行指令

如果你在本地环境运行，标准步骤如下：

# 1. 创建项目 (如果尚未创建)
npm create vite@latest stardust-mochi -- --template react

# 2. 进入目录并安装依赖
cd stardust-mochi
npm install
npm install lucide-react

# 3. 配置 Tailwind CSS (按 Tailwind 官方 Vite 指南配置 tailwind.config.js 和 index.css)

# 4. 将之前的 App.jsx 代码覆盖 src/App.jsx

# 5. 启动开发服务器
npm run dev


5.3 在线平台运行

本项目代码非常精简，可以直接复制 App.jsx 的全部内容粘贴到 CodeSandbox, StackBlitz 或任何支持 React + Tailwind 的在线 IDE 中直接运行。