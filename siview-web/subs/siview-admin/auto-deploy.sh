#!/bin/bash

# ======================
# 配置区
# ======================
REMOTE_HOST="172.16.100.14"
REMOTE_PORT="22"
REMOTE_USER="sium"
REMOTE_PASS="Qwer=1234"
REMOTE_DIR="/home/sium/documents/siview3.0/app/web/html/siview-admin"
LOCAL_DIST="./dist"

# ======================
# 1. 前端打包
# ======================
echo ">>> 项目 siview-admin 开始 yarn run build 打包..."
yarn run build

if [ $? -ne 0 ]; then
  echo "❌ yarn run build 失败，终止部署"
  exit 1
fi

echo "✅ 打包完成"

# ======================
# 2. 检查 dist 目录
# ======================
if [ ! -d "$LOCAL_DIST" ]; then
  echo "❌ dist 目录不存在，终止部署"
  exit 1
fi

# ======================
# 3. SFTP 上传
# ======================
echo ">>> 开始上传到远程服务器..."

# 使用 expect 自动输入密码
expect << EOF
spawn sftp -P $REMOTE_PORT $REMOTE_USER@$REMOTE_HOST
expect "password:"
send "$REMOTE_PASS\r"

# 进入远端目录
expect "sftp>"
send "cd $REMOTE_DIR\r"

# 上传 dist 下所有文件
expect "sftp>"
send "put -r $LOCAL_DIST/* .\r"

expect "sftp>"
send "bye\r"
EOF

echo "✅ 上传完成"