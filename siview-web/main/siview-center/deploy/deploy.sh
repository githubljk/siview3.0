#!/bin/bash

# ============================================================
# 前端项目部署脚本
# ============================================================
# 使用方法: ./deploy.sh
# 功能: 构建项目并启动 Docker 容器
# ============================================================

set -e  # 遇到错误立即退出

# 颜色输出
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}=== 开始部署 ===${NC}"

# 1. 进入项目根目录
echo -e "${YELLOW}步骤 1: 进入项目根目录${NC}"
cd "$(dirname "$0")/.."
echo "当前目录: $(pwd)"

# 2. 检查 node_modules 是否存在
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}步骤 2: 安装依赖${NC}"
    npm install || yarn install
else
    echo -e "${GREEN}步骤 2: 依赖已安装，跳过${NC}"
fi

# 3. 构建项目
echo -e "${YELLOW}步骤 3: 构建项目${NC}"
npm run build || yarn build

# 4. 检查 dist 目录
if [ ! -d "dist" ]; then
    echo -e "${RED}错误: dist 目录不存在，构建可能失败${NC}"
    exit 1
fi
echo -e "${GREEN}构建成功，dist 目录大小: $(du -sh dist | cut -f1)${NC}"

# 5. 进入 deploy 目录
echo -e "${YELLOW}步骤 4: 启动 Docker 容器${NC}"
cd deploy

# 6. 停止旧容器（如果存在）
docker-compose down 2>/dev/null || true

# 7. 创建日志目录
mkdir -p logs

# 8. 启动容器
docker-compose up -d

# 9. 检查容器状态
echo -e "${YELLOW}步骤 5: 检查容器状态${NC}"
sleep 3
docker-compose ps

# 10. 输出访问地址
echo -e "${GREEN}=== 部署完成 ===${NC}"
echo -e "${GREEN}访问地址: http://172.16.100.14:9002${NC}"
echo -e "${YELLOW}提示: 使用 docker-compose logs -f 查看日志${NC}"