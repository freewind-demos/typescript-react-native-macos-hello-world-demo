# React Native macOS 计数器 Demo

## 简介

用 **TypeScript + React Native for macOS** 在原生 macOS 窗口里渲染 React 界面。Demo 展示最小可运行链路：Metro 打包 JS → `react-native-macos` 宿主加载 → `Pressable` 与 `useState` 驱动计数器，并随系统浅色/深色模式切换样式。

## 快速开始

### 环境要求

- macOS（本 Demo 仅面向桌面 macOS）
- Node.js ≥ 20
- Xcode 与 Command Line Tools
- CocoaPods（`gem install cocoapods` 或 `brew install cocoapods`）
- pnpm（仓库内通过 `.npmrc` 使用 `node-linker=hoisted`）

### 运行

推荐一键（自动先起 Metro，再编译启动）：

```bash
cd typescript-react-native-macos-hello-world-demo
pnpm install
pnpm pod-install
pnpm dev
```

或手动两终端：

```bash
cd typescript-react-native-macos-hello-world-demo
pnpm install
pnpm pod-install
pnpm start
```

另开终端：

```bash
cd typescript-react-native-macos-hello-world-demo
pnpm macos
```

首次编译会较慢；之后增量构建会快很多。

也可用 Xcode 打开 `macos/ReactNativeMacOSCounterDemo.xcworkspace`，直接 Run。

## 注意事项

- `react-native-macos` 当前稳定版为 **0.81.x**，需与 `react-native@0.81.x` 小版本对齐；勿随意升到 0.84+，macOS 端尚未跟进。
- `react-native-macos-init` 默认走 npm 安装；本仓库统一用 pnpm，已提供 `pnpm-lock.yaml`。
- 若 `pod install` 失败，先 `cd macos && pod repo update` 再重试。
- Debug 模式从 Metro 拉 JS，**必须先有 Metro**（`pnpm start` 或 `pnpm dev`）。若红屏 `Unable to load script`，几乎都是 Metro 未启动或 8081 被占用。

## 教程

### 1. 关键概念

React Native for macOS 是微软维护的 RN 平台扩展：业务 UI 仍写 React/TS，原生侧由 AppKit 窗口承载。与 Electron 不同，这里不是嵌 Chromium，而是 RN 自己的 macOS 渲染管线。

### 2. Demo 原理

1. `@react-native-community/cli init` 生成基础 RN 工程（本 Demo 使用 `0.81.6`）。
2. `npx react-native-macos-init` 注入 `macos/` 目录、`react-native-macos` 依赖与 Xcode 工程。
3. `index.js` 通过 `AppRegistry.registerComponent` 注册根组件。
4. `pnpm start` 启动 Metro；`pnpm macos` 编译原生壳并连接 Metro 加载 `App.tsx`。

### 3. 关键代码解读

`App.tsx` 是全部业务逻辑：

- `SafeAreaProvider` / `useSafeAreaInsets`：适配 macOS 窗口安全区，避免内容贴边。
- `useColorScheme`：跟随系统深浅色，切换两套 `StyleSheet`。
- `Platform.OS`：运行时显示当前平台标识（macOS 下为 `macos`）。
- `Pressable` + `useState`：验证原生点击与 React 状态刷新是否正常。

原生入口在 `macos/ReactNativeMacOSCounterDemo-macOS/AppDelegate.mm`，一般无需修改；日常开发只改 `App.tsx` 与 TS 资源即可。
