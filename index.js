// Metro 入口：把根组件注册到 React Native 运行时
import { AppRegistry } from 'react-native';
// 根 React 组件
import App from './App';
// 读取 app.json 里的应用显示名
import { name as appName } from './app.json';

// 向原生壳注册 JS 组件名与实现
AppRegistry.registerComponent(appName, () => App);
