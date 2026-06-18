// React Native macOS 计数器 Demo 根组件
import { FC, useState } from 'react';
// 从 react-native 引入跨平台 UI 与平台信息
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useColorScheme,
  View,
} from 'react-native';
// 安全区上下文，适配 macOS 窗口内边距
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

// 应用入口：包裹安全区 Provider
const App: FC = () => {
  // 读取系统浅色/深色模式
  const isDarkMode = useColorScheme() === 'dark';

  return (
    // 向子树提供安全区尺寸
    <SafeAreaProvider>
      {/* 主界面，传入当前配色模式 */}
      <AppContent isDarkMode={isDarkMode} />
    </SafeAreaProvider>
  );
};

// 主界面 props：是否深色模式
type AppContentProps = {
  isDarkMode: boolean;
};

// 计数器主界面
const AppContent: FC<AppContentProps> = ({ isDarkMode }) => {
  // 当前窗口安全区内边距
  const safeAreaInsets = useSafeAreaInsets();
  // 计数器状态
  const [count, setCount] = useState(0);
  // 按配色模式选择样式表
  const palette = isDarkMode ? stylesDark : stylesLight;

  return (
    // 根容器，叠加安全区 padding
    <View
      style={[
        palette.screen,
        {
          paddingTop: safeAreaInsets.top + 24,
          paddingBottom: safeAreaInsets.bottom + 24,
          paddingLeft: safeAreaInsets.left + 32,
          paddingRight: safeAreaInsets.right + 32,
        },
      ]}>
      {/* 平台标识 */}
      <Text style={palette.badge}>react-native-macos · {Platform.OS}</Text>
      {/* 标题 */}
      <Text style={palette.title}>macOS 原生窗口里的 React Native</Text>
      {/* 说明文案 */}
      <Text style={palette.subtitle}>
        点击下方按钮验证状态更新与原生 Pressable 交互。
      </Text>
      {/* 当前计数值 */}
      <Text style={palette.count}>{count}</Text>
      {/* 按钮行 */}
      <View style={styles.row}>
        {/* 减一 */}
        <Pressable
          style={({ pressed }) => [
            palette.button,
            pressed && palette.buttonPressed,
          ]}
          onPress={() => setCount(value => value - 1)}>
          <Text style={palette.buttonText}>− 1</Text>
        </Pressable>
        {/* 归零 */}
        <Pressable
          style={({ pressed }) => [
            palette.button,
            palette.buttonSecondary,
            pressed && palette.buttonPressed,
          ]}
          onPress={() => setCount(0)}>
          <Text style={palette.buttonText}>重置</Text>
        </Pressable>
        {/* 加一 */}
        <Pressable
          style={({ pressed }) => [
            palette.button,
            pressed && palette.buttonPressed,
          ]}
          onPress={() => setCount(value => value + 1)}>
          <Text style={palette.buttonText}>+ 1</Text>
        </Pressable>
      </View>
    </View>
  );
};

// 横向按钮布局
const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: 12,
  },
});

// 浅色主题样式
const stylesLight = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f5f5f7',
    justifyContent: 'center',
    gap: 16,
  },
  badge: {
    alignSelf: 'flex-start',
    color: '#6e6e73',
    fontSize: 13,
    fontWeight: '600',
  },
  title: {
    color: '#1d1d1f',
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    color: '#424245',
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 520,
  },
  count: {
    color: '#0071e3',
    fontSize: 72,
    fontWeight: '700',
    marginVertical: 8,
  },
  button: {
    backgroundColor: '#0071e3',
    borderRadius: 10,
    minWidth: 96,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  buttonSecondary: {
    backgroundColor: '#6e6e73',
  },
  buttonPressed: {
    opacity: 0.75,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

// 深色主题样式
const stylesDark = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#1c1c1e',
    justifyContent: 'center',
    gap: 16,
  },
  badge: {
    alignSelf: 'flex-start',
    color: '#98989d',
    fontSize: 13,
    fontWeight: '600',
  },
  title: {
    color: '#f5f5f7',
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    color: '#d1d1d6',
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 520,
  },
  count: {
    color: '#0a84ff',
    fontSize: 72,
    fontWeight: '700',
    marginVertical: 8,
  },
  button: {
    backgroundColor: '#0a84ff',
    borderRadius: 10,
    minWidth: 96,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  buttonSecondary: {
    backgroundColor: '#636366',
  },
  buttonPressed: {
    opacity: 0.75,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

// 默认导出根组件
export default App;
