# ✨ 酷炫 TodoList

一个功能丰富、设计现代化的 TodoList 应用，使用 React 构建。

## 🎯 功能特性

- ✅ **任务管理** - 添加、完成、删除任务
- 🎨 **主题切换** - 支持亮色/暗色主题
- 🎭 **流畅动画** - 使用 Framer Motion 实现丝滑动画效果
- 🎪 **拖拽排序** - 使用 @dnd-kit 实现任务拖拽排序
- 💾 **数据持久化** - 使用 localStorage 自动保存数据
- 🎯 **任务筛选** - 查看全部/进行中/已完成任务
- 📊 **统计信息** - 实时显示任务统计数据
- 📱 **响应式设计** - 完美适配各种屏幕尺寸

## 🛠️ 技术栈

- **React 18** - UI 框架
- **Vite** - 构建工具
- **Framer Motion** - 动画库
- **@dnd-kit** - 拖拽功能
- **CSS Variables** - 主题系统

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将在 http://localhost:3000 自动打开

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

## 💡 使用说明

1. **添加任务** - 在输入框中输入任务内容，点击 + 按钮或按回车键添加
2. **完成任务** - 点击任务前的复选框标记任务为已完成
3. **删除任务** - 点击任务右侧的 × 按钮删除任务
4. **拖拽排序** - 按住任务左侧的拖拽图标，上下拖动调整顺序
5. **切换主题** - 点击右上角的月亮/太阳图标切换主题
6. **筛选任务** - 使用筛选按钮查看不同状态的任务

## 🎨 设计特色

- **毛玻璃效果** - 使用 backdrop-filter 实现现代化的毛玻璃背景
- **渐变色彩** - 精心设计的紫色渐变配色方案
- **微交互动画** - 每个操作都有流畅的视觉反馈
- **深色模式** - 护眼的深色主题
- **阴影层次** - 细腻的阴影设计增强立体感

## 📂 项目结构

```
claude-test-demo/
├── public/
├── src/
│   ├── components/
│   │   ├── TodoItem.jsx      # 任务项组件
│   │   └── AddTodo.jsx       # 添加任务组件
│   ├── hooks/
│   │   ├── useLocalStorage.js # 本地存储 Hook
│   │   └── useTheme.js        # 主题管理 Hook
│   ├── App.jsx               # 主应用组件
│   ├── main.jsx              # 应用入口
│   └── styles.css            # 全局样式
├── index.html
├── vite.config.js
└── package.json
```

## 🔧 自定义配置

### 修改主题颜色

编辑 `src/styles.css` 中的 CSS 变量：

```css
:root[data-theme="light"] {
  --bg-gradient-1: #667eea;
  --bg-gradient-2: #764ba2;
  /* 修改更多颜色... */
}
```

### 调整动画速度

修改 Framer Motion 的 `transition` 参数：

```jsx
<motion.div
  transition={{ duration: 0.3 }} // 调整动画时长
>
```

## 📝 许可证

MIT License

---

用 ❤️ 打造的酷炫 TodoList
