#!/bin/bash
# 双击即可启动本地预览服务器
# 自动在浏览器打开 index.html

cd "$(dirname "$0")"

echo ""
echo "==========================================="
echo "  🥕 电商视觉设计包 · 本地预览服务器"
echo "==========================================="
echo ""
echo "📂 当前目录：$(pwd)"
echo "🌐 服务地址：http://localhost:8000"
echo ""
echo "✅ 3 秒后自动在浏览器打开 index.html"
echo "⚠️  关闭此窗口即可停止服务"
echo ""
echo "==========================================="
echo ""

sleep 3
open "http://localhost:8000/index.html"

python3 -m http.server 8000
