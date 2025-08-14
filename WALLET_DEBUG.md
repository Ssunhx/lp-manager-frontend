# 钱包连接调试指南

## 🔍 测试步骤

### 1. 打开开发者工具
- 在浏览器中按 `F12` 或右键 → 检查
- 切换到 "Console" 标签页

### 2. 点击 "Select Wallet" 按钮
- 应该看到模态框出现在屏幕中央
- 检查控制台是否有任何错误信息

### 3. 查看控制台输出
应该看到类似这样的调试信息：
```
All wallets: ['Nightly', 'OKX Wallet']
Allowed wallets: ['Nightly', 'OKX Wallet']
```

### 4. 点击钱包选项
- 如果钱包已安装，应该显示 "Detected" 状态
- 点击钱包按钮时，控制台应该显示：
```
Clicking wallet: Nightly
Found wallet: Nightly
Wallet ready state: Installed
Attempting to connect...
Connected successfully!
```

## 🛠️ 新的改进

### SimpleWalletModal 特性
1. **硬编码钱包选项**：不依赖钱包适配器的复杂过滤
2. **更清晰的状态显示**：明确显示是否检测到钱包
3. **更好的错误处理**：详细的控制台日志
4. **直接连接逻辑**：简化的选择和连接流程

### 支持的钱包
- 🌙 **Nightly** - 移动优先的Solana钱包
- 🔷 **OKX Wallet** - 多链支持的加密货币钱包

### 如果钱包没有反应
1. 检查钱包是否已安装
2. 查看浏览器控制台的错误信息
3. 确保钱包扩展已启用
4. 尝试刷新页面重新连接

## 📱 预期行为
1. 点击 "Select Wallet" → 模态框居中显示
2. 显示已安装的钱包（绿色 "Detected"）
3. 点击钱包选项 → 模态框关闭，钱包连接开始
4. 成功连接后，显示钱包信息和断开连接按钮

如果仍有问题，请查看浏览器控制台的具体错误信息！
