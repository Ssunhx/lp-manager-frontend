# oneClickLP

A React-based Solana liquidity provider (LP) management application, exclusively supporting Nightly and OKX Wallet for optimal performance.

## 功能特性

- 🦋 **钱包连接**: 支持多种Solana钱包，包括：
  - Nightly Wallet
  - OKX Wallet
  - Phantom
  - Solflare
  - Torus

- 📊 **LP管理**: 
  - 查看流动性位置
  - 管理LP代币
  - 添加/移除流动性
  - 实时APY显示

- 🎨 **现代化UI**: 
  - 响应式设计
  - 美观的渐变样式
  - 流畅的交互动画

## 技术栈

- **前端**: React + TypeScript
- **钱包集成**: Solana Wallet Adapter
- **样式**: CSS3 with modern features
- **网络**: Solana Devnet

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm start
```

应用将在 http://localhost:3000 打开。

### 构建生产版本

```bash
npm run build
```

## 钱包集成

### Supported Wallets

1. **Nightly** 🌙 - Mobile-first Solana wallet (auto-detected)
2. **OKX Wallet** 🔷 - Multi-chain cryptocurrency wallet (auto-detected)

*oneClickLP exclusively supports these two wallets for optimal performance and user experience.*

### 钱包连接流程

1. 点击"Select Wallet"按钮
2. 从弹窗中选择你的钱包
3. 按照钱包提示完成连接
4. 开始管理你的LP位置

## 项目结构

```
src/
├── components/
│   ├── WalletProvider.tsx      # 钱包提供者配置
│   ├── WalletButton.tsx        # 钱包连接按钮
│   ├── LPManager.tsx          # LP管理主组件
│   └── WalletInfo.tsx         # 支持钱包信息展示
├── App.tsx                     # 主应用组件
├── App.css                     # 应用样式
└── index.tsx                   # 应用入口
config-overrides.js            # Webpack配置覆盖
```

## 开发说明

### 添加新钱包

钱包会自动检测并显示在钱包选择界面中。如需添加特定钱包适配器：

1. 安装对应的钱包适配器包
2. 在`WalletProvider.tsx`中导入并添加到wallets数组
3. 钱包会自动出现在连接选项中

### 自定义样式

应用使用CSS变量和现代CSS特性，可以通过修改`App.css`中的颜色和样式变量来自定义外观。

## 注意事项

- 当前配置使用Solana Devnet网络
- 确保安装了对应的钱包扩展
- LP位置数据当前为模拟数据，生产环境需要连接实际的Solana程序

## 故障排除

### ✅ 已解决的问题

1. **编译错误 "Module not found: Error: Can't resolve 'crypto'"**
   - ✅ 已通过完整的`config-overrides.js`解决
   - ✅ 包含所有必要的Node.js polyfills

2. **页面崩溃和运行时错误**
   - ✅ 添加了错误边界组件提高稳定性
   - ✅ 简化钱包配置，移除问题钱包

3. **Source map警告**
   - ✅ 已通过webpack配置忽略第三方库的source map警告

### 常见问题

1. **钱包连接失败**
   - 确保钱包扩展已安装并启用
   - 检查钱包是否支持Solana网络
   - 尝试刷新页面或重启浏览器

2. **Nightly/OKX钱包未显示**
   - 这些钱包通过标准钱包检测机制自动识别
   - 确保钱包已正确安装并支持Solana
   - 移动端钱包可能需要使用WalletConnect

3. **样式显示异常**
   - 清除浏览器缓存
   - 确保CSS文件正确加载

4. **如果遇到任何错误**
   - 应用现在有错误边界，会显示友好的错误页面
   - 可以尝试刷新页面解决问题

## 贡献

欢迎提交问题和功能请求！

## 许可证

MIT License