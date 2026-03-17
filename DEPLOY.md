# 🚀 部署上线指南

## 方案选择

### 方案 A: Vercel 部署（推荐，最简单）
**适合**: 快速上线，免费额度够用
- ✅ 免费 HTTPS
- ✅ 自动 CI/CD
- ✅ 全球 CDN
- ⚠️ 需要迁移数据库到云存储

### 方案 B: 自建服务器
**适合**: 数据完全自控，长期运营
- ✅ 数据本地存储
- ✅ 完全控制
- ⚠️ 需要服务器和域名配置

### 方案 C: 国内云平台
**适合**: 国内访问速度快
- 阿里云 / 腾讯云 / 华为云
- 需要 ICP 备案

---

## 部署前准备

### 1. 数据库迁移（必须）
当前使用 JSON 文件存储，生产环境需要迁移到：
- PostgreSQL（推荐）
- MySQL
- MongoDB

### 2. 文件存储（推荐）
当前使用本地存储，生产环境建议：
- AWS S3
- Cloudflare R2（便宜）
- 阿里云 OSS
- 腾讯云 COS

### 3. 环境变量
```env
NEXTAUTH_URL=https://your-domain.com
NEXTAUTH_SECRET=生成一个随机密钥
DATABASE_URL=postgresql://user:pass@host:5432/dbname
```

---

## 快速部署到 Vercel

### 步骤 1: 准备 GitHub 仓库
```bash
cd student-portal
git init
git add .
git commit -m "Initial commit"
# 推送到 GitHub
```

### 步骤 2: 连接 Vercel
1. 访问 https://vercel.com
2. 登录（可用 GitHub 登录）
3. 点击 "Add New Project"
4. 导入 GitHub 仓库
5. 配置环境变量
6. 点击 Deploy

### 步骤 3: 配置数据库
推荐使用 Vercel Postgres 或 Neon:
```bash
npm install @vercel/postgres
```

---

## 自建服务器部署

### 步骤 1: 服务器准备
- Node.js 18+
- PM2 进程管理
- Nginx 反向代理
- SSL 证书（Let's Encrypt）

### 步骤 2: 构建项目
```bash
npm install
npm run build
```

### 步骤 3: 启动服务
```bash
pm2 start npm --name "student-portal" -- start
pm2 save
pm2 startup
```

### 步骤 4: Nginx 配置
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

---

## 推荐配置（教育机构）

| 项目 | 推荐方案 | 成本 |
|------|----------|------|
| 托管 | Vercel Pro | ¥200/月 |
| 数据库 | Neon Postgres | 免费 |
| 文件存储 | Cloudflare R2 | ¥0.1/GB/月 |
| 域名 | 阿里云 | ¥60/年 |
| **总计** | | **约 ¥250/月** |

---

## 下一步

请告诉我：
1. **部署方式**: Vercel / 自建服务器 / 其他？
2. **域名**: 已有域名 / 需要新注册？
3. **用户规模**: 预计多少学生使用？
4. **数据存储**: 需要迁移到云数据库吗？

我会根据你的选择提供详细部署步骤。
