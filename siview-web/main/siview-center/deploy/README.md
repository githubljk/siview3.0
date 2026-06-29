# 前端项目 Docker + Nginx 部署指南

## 目录结构

```
deploy/
├── nginx.conf          # Nginx 配置文件（核心配置）
├── docker-compose.yml  # Docker Compose 配置（容器编排）
├── deploy.sh           # 部署脚本（一键部署）
├── logs/               # Nginx 日志目录（运行时生成）
└── README.md           # 本说明文档
```

## 快速部署

### 一键部署（推荐）
```bash
cd deploy
chmod +x deploy.sh      # 给脚本执行权限
./deploy.sh             # 执行部署
```

### 手动部署步骤

**1. 构建前端项目**
```bash
# 在项目根目录执行
npm run build  # 或 yarn build
# 生成 dist 目录，包含打包后的静态文件
```

**2. 启动 Docker 容器**
```bash
cd deploy
docker-compose up -d
```

**3. 验证部署**
访问 http://172.16.100.14:9002

## 常用命令

| 命令 | 说明 |
|------|------|
| `docker-compose up -d` | 启动容器（后台运行） |
| `docker-compose down` | 停止并删除容器 |
| `docker-compose restart` | 重启容器 |
| `docker-compose logs -f` | 查看实时日志 |
| `docker-compose ps` | 查看容器状态 |

## 更新部署

修改代码后重新部署：
```bash
# 方式一：使用脚本
./deploy.sh

# 方式二：手动
npm run build
cd deploy
docker-compose restart
```

## 配置说明

### 端口映射
- 宿主机端口：9002
- 容器内部端口：80（nginx 监听）
- 访问地址：http://172.16.100.14:9002

### 目录挂载
| 宿主机路径 | 容器路径 | 说明 |
|------------|----------|------|
| `../dist` | `/usr/share/nginx/html` | 前端静态文件 |
| `./nginx.conf` | `/etc/nginx/nginx.conf` | nginx 配置 |
| `./logs` | `/var/log/nginx` | nginx 日志 |

### Vue SPA 关键配置
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```
这段配置确保 Vue Router history 模式正常工作。

## 常见问题

**Q: 修改 nginx.conf 后如何生效？**
```bash
docker-compose restart
# 或进入容器执行
docker exec siview-web-nginx nginx -s reload
```

**Q: 如何查看 nginx 日志？**
```bash
# 方式一：在宿主机直接查看
cat logs/access.log
cat logs/error.log

# 方式二：进入容器查看
docker exec siview-web-nginx cat /var/log/nginx/access.log
```

**Q: 容器无法启动？**
```bash
# 查看错误日志
docker-compose logs

# 检查配置文件语法
docker exec siview-web-nginx nginx -t
```

## 生产环境建议

1. **使用具体版本标签**：`nginx:1.24-alpine` 而非 `nginx:alpine`
2. **配置 HTTPS**：添加 SSL 证书配置
3. **启用 Gzip**：已配置，减少传输体积
4. **设置日志轮转**：避免日志文件过大
5. **配置监控**：添加健康检查已配置）