# 🚢 泰坦尼克号生存预测器（Vue 3 版本）

基于 **Vue 3 + Vite + onnxruntime-web** 的浏览器端神经网络推理应用。  
完全在本地运行，无需后端，不上传任何数据。

---

## 项目结构

```
titanic-vue/
├── public/
│   └── titanic_model.onnx        # ONNX 模型（浏览器直接加载）
├── src/
│   ├── composables/
│   │   └── useOnnxModel.js       # 模型加载与推理逻辑（Composable）
│   ├── components/
│   │   ├── StatusBadge.vue       # 模型加载状态徽章
│   │   ├── FormField.vue         # 通用表单字段组件
│   │   └── ResultPanel.vue       # 预测结果展示组件
│   ├── App.vue                   # 根组件（页面主体）
│   ├── main.js                   # 应用入口
│   └── style.css                 # 全局样式
├── index.html                    # HTML 入口
├── vite.config.js                # Vite 配置
├── package.json                  # 依赖声明
└── README.md                     # 本文档
```

---

## 🚀 启动流程（完整步骤）

### 第一步：安装 Node.js

访问 [https://nodejs.org](https://nodejs.org)，下载并安装 **LTS 版本**（推荐 20.x 或更高）。

安装完成后，打开终端验证：

```bash
node -v    # 应显示 v20.x.x 或更高
npm -v     # 应显示 10.x.x 或更高
```

---

### 第二步：进入项目目录

```bash
cd titanic-vue
```

---

### 第三步：安装依赖

```bash
npm install
```

> 首次运行会自动下载所有依赖包（Vue、Vite、onnxruntime-web），需要联网，大约需要 1~2 分钟。  
> 安装完成后会生成 `node_modules/` 文件夹。

---

### 第四步：启动开发服务器

```bash
npm run dev
```

终端会显示类似：

```
  VITE v5.x.x  ready in 300ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

在浏览器打开 `http://localhost:5173`，看到页面顶部状态标签变为绿色 **"模型就绪"** 后即可开始预测。

---

## 📦 打包生产版本

```bash
npm run build
```

构建完成后会生成 `dist/` 文件夹，将其上传到任意静态托管平台即可部署：

| 平台 | 部署方式 |
|------|---------|
| **GitHub Pages** | 推送 `dist/` 内容到 `gh-pages` 分支 |
| **Netlify** | 拖拽 `dist/` 文件夹到 netlify.com/drop |
| **Vercel** | `npx vercel` 自动检测并部署 |

预览生产构建效果：
```bash
npm run preview
```

---

## 🧠 技术架构

### 组件结构

```
App.vue
├── StatusBadge.vue      ← 显示模型加载状态（加载中 / 就绪 / 失败）
├── FormField.vue        ← 复用的输入组件（支持 input / select）
└── ResultPanel.vue      ← 预测结果（概率、进度条、乘客摘要）
```

### Composable：useOnnxModel.js

封装了模型生命周期的核心逻辑：

| 导出项 | 类型 | 说明 |
|--------|------|------|
| `status` | `Ref<string>` | `'loading'` / `'ready'` / `'error'` |
| `loadModel()` | `async function` | 加载 ONNX 模型 |
| `predict(inputs)` | `async function` | 执行推理，返回 `[0,1]` 概率值 |

### Vue 3 核心特性使用

| 特性 | 使用位置 | 用途 |
|------|---------|------|
| `Composition API` | App.vue, Composable | 逻辑组织 |
| `reactive()` | App.vue | 表单状态管理 |
| `ref()` | App.vue, ResultPanel | 响应式数据 |
| `computed()` | ResultPanel, StatusBadge | 派生状态 |
| `watch()` | ResultPanel | 结果变化时触发动画 |
| `onMounted()` | App.vue | 页面加载后初始化模型 |
| `v-model` | App.vue ↔ FormField | 双向绑定 |
| `<Transition>` | ResultPanel | 结果淡入动画 |
| `defineProps / defineEmits` | FormField, StatusBadge | 组件通信 |

---

## 🔧 常见问题

**Q: 模型一直显示"加载中"？**  
A: 检查 `public/titanic_model.onnx` 文件是否存在，且文件大小不为 0。

**Q: 控制台报 `SharedArrayBuffer` 相关错误？**  
A: `vite.config.js` 已配置了所需的 COOP/COEP 响应头，确保使用 `npm run dev` 启动，不要用其他服务器直接托管 `dist/`。

**Q: `npm install` 很慢？**  
A: 可切换到国内镜像源：
```bash
npm config set registry https://registry.npmmirror.com
npm install
```

---

## 📄 数据与模型

- 模型由 `test.py` 使用 PyTorch 训练，导出为 ONNX 格式（opset 12）
- 训练数据来源：[Stanford CS109 Titanic CSV](https://web.stanford.edu/class/archive/cs/cs109/cs109.1166/stuff/titanic.csv)
- 输入特征标准化参数：Age (μ=29.7, σ=14.5)，Fare (μ=32.2, σ=49.7)
