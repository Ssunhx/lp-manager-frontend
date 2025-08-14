# 🔧 钱包连接故障排除指南

## ✅ 已修复的问题

### 1. 点击Nightly弹出OKX链接的问题
**原因**: 钱包检测逻辑错误，没有正确映射钱包名称和实际钱包对象

**解决方案**: 
- 创建了直接的浏览器钱包检测函数
- 使用 `window.nightly?.solana` 和 `window.okxwallet?.solana` 直接检测
- 修复了钱包选择和连接的逻辑

### 2. 点击OKX钱包没反应的问题
**原因**: 钱包适配器名称不匹配和连接逻辑错误

**解决方案**:
- 简化钱包选择逻辑
- 直接使用浏览器中的钱包对象
- 改进错误处理和调试日志

## 🔍 测试步骤

### 1. 基本钱包检测测试
访问: http://localhost:3000/wallet-test.html
- 查看页面显示的钱包检测结果
- 打开浏览器控制台查看详细日志

### 2. 主应用测试
访问: http://localhost:3000
1. 点击 "Select Wallet" 按钮
2. 查看控制台输出，应该显示:
   ```
   Clicking wallet: Nightly (或 OKX Wallet)
   Found Nightly wallet in browser (或相应的OKX信息)
   ```

### 3. 钱包连接测试
- **如果钱包已安装**: 显示 "Detected" 状态，点击应该开始连接
- **如果钱包未安装**: 显示 "Click to Install"，点击应该打开安装页面

## 📱 预期行为

### Nightly 钱包
- **已安装**: 显示绿色 "Detected" 状态
- **点击后**: 模态框关闭，开始连接流程
- **未安装**: 点击打开 https://nightly.app/download

### OKX 钱包  
- **已安装**: 显示绿色 "Detected" 状态
- **点击后**: 模态框关闭，开始连接流程
- **未安装**: 点击打开 https://www.okx.com/download

## 🐛 如果仍有问题

### 检查控制台日志
打开浏览器开发者工具 (F12)，查看Console标签页的错误信息

### 常见错误和解决方案

1. **"Wallet not found in browser"**
   - 确保钱包扩展已安装并启用
   - 刷新页面重试

2. **"Connection failed"**  
   - 检查钱包是否允许连接
   - 确保选择了正确的网络 (Devnet)

3. **钱包按钮点击无反应**
   - 查看控制台是否有JavaScript错误
   - 确保钱包扩展版本是最新的

### 手动检测钱包
在浏览器控制台中运行:
```javascript
console.log('Nightly:', !!window.nightly?.solana);
console.log('OKX:', !!window.okxwallet?.solana);
```

## 🔄 重置连接
如果连接出现问题:
1. 刷新页面
2. 在钱包扩展中断开连接
3. 重新尝试连接

现在钱包连接应该正常工作了！如果还有问题，请查看控制台的具体错误信息。
