#!/bin/bash

echo "🚀 启动Solana LP Manager应用..."
echo "📦 安装依赖中..."

# 安装依赖
npm install

echo "🔥 启动开发服务器..."
echo "📱 应用将在 http://localhost:3000 打开"
echo "💼 支持的钱包: Nightly, OKX Wallet, Phantom, Solflare, Torus"
echo ""
echo "按 Ctrl+C 停止服务器"

# 启动开发服务器
npm start
