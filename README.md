# Stardust Mochi
Stardust Mochi is a gentle web pet prototype rebuilt into a runnable Vite + React project with separated data, gameplay logic, and UI layers.<br/>**Stardust Mochi 是一个治愈系 Web 电子宠物原型，现已整理为可运行的 Vite + React 工程，并拆分为数据层、玩法逻辑层和界面层。**

## Overview
- A slow-paced, zero-anxiety mochi pet that reacts through CSS shape animation, kaomoji, and hidden personality traits instead of punishment loops.<br/>**这是一个慢节奏、零焦虑的麻糬宠物体验，通过 CSS 形变、颜文字和隐藏性格反馈表达状态，而不是依赖惩罚循环。**
- The current refactor extracts constants, enemy generation, world progression, and interaction rules into engine modules while keeping the React hook as the lifecycle bridge.<br/>**当前重构已将常量、敌人生成、世界推进和互动规则抽到 engine 模块中，同时保留 React hook 作为生命周期与输入桥接层。**
- The original single-file prototype remains preserved in origin/App.jsx as a fallback snapshot during migration.<br/>**原始单文件原型仍保存在 origin/App.jsx 中，作为迁移过程中的可回填备份。**

## Architecture
- src/data stores world constants, animation CSS, battle labels, and species definitions for future reuse outside React.<br/>**src/data 用于集中保存世界常量、动画 CSS、战斗标签与物种定义，便于未来脱离 React 复用。**
- src/logic/engine contains pure gameplay rules such as ticking, interaction outcomes, training resolution, adventure return, and war outcome evaluation.<br/>**src/logic/engine 包含纯玩法规则，例如时间推进、互动结算、特训结果、探险归来与战争胜负判定。**
- src/logic/hooks/useMochiGame.js owns state, timers, and effect orchestration so the screen layer stays focused on composition.<br/>**src/logic/hooks/useMochiGame.js 负责状态、定时器与副作用编排，让屏幕层专注于组合视图。**
- src/view/screens and src/view/components split the original render tree into status, stage, message, and control surfaces while preserving the existing look and interaction flow.<br/>**src/view/screens 与 src/view/components 将原始渲染树拆为状态栏、舞台区、消息区和操作区，同时尽量保持原有外观与交互流程。**
- This is a strong Unity-migration-ready baseline, but not yet a full gameplay engine extraction for every possible future system.<br/>**这已经是一个较适合未来迁移到 Unity 的基线，但还不是对所有潜在系统都完成彻底剥离的最终形态。**

## Tech Stack
- React 18, Vite 6, Tailwind CSS 3, and lucide-react power the current web build.<br/>**当前 Web 工程基于 React 18、Vite 6、Tailwind CSS 3 和 lucide-react。**
- GitHub Pages deployment is handled through GitHub Actions with the Vite base path fixed to /StardustMochi/.<br/>**GitHub Pages 部署通过 GitHub Actions 处理，且 Vite 的 base 已固定为 /StardustMochi/。**

## Scripts
- npm install<br/>**安装项目依赖。**
- npm run dev<br/>**启动本地开发服务器。**
- npm run build<br/>**构建生产版本。**
- npm run preview<br/>**本地预览构建产物。**

## Deployment
- Push to the main branch to trigger the GitHub Pages workflow.<br/>**推送到 main 分支后会自动触发 GitHub Pages 工作流。**
- The expected Pages URL is https://onovich.github.io/StardustMochi/.<br/>**预期的 Pages 地址是 https://onovich.github.io/StardustMochi/ 。**
- In the repository settings, switch Pages Source to GitHub Actions before the first release check.<br/>**在首次验收前，需要到仓库设置中把 Pages Source 切换为 GitHub Actions。**

## Development Notes
- The project keeps the original prototype nearby so future AI or human collaborators can compare behavior during refactors.<br/>**项目保留了原始原型文件，方便后续 AI 或人工协作者在重构时对照行为。**
- Hidden personality stats still live behind a React ref, matching the original black-box design while avoiding unnecessary rerenders.<br/>**隐藏性格数值仍通过 React ref 维护，以延续原有黑盒设计并避免不必要的重渲染。**