# 📚 学生文件管理系统

教育机构学生文件存储平台 - 每个学生独立账号，安全存储个人文件。

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env`：
```bash
cp .env.example .env
```

编辑 `.env` 文件，填入数据库连接字符串。

### 3. 初始化数据库

```bash
npm run db:push
npm run db:generate
```

### 4. 创建管理员账号

```bash
npx tsx scripts/create-admin.ts
```

默认管理员账号：
- **用户名**: `admin`
- **密码**: `admin123`

### 5. 启动开发服务器

```bash
npm run dev
```

访问 http://localhost:3000

## 🌐 部署到 Vercel

### 步骤 1: 准备数据库

1. 访问 https://neon.tech 注册账号
2. 创建新项目，获取数据库连接字符串
3. 复制连接字符串到 Vercel 环境变量

### 步骤 2: 推送 GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/student-portal.git
git push -u origin main
```

### 步骤 3: 部署到 Vercel

1. 访问 https://vercel.com
2. 使用 GitHub 登录
3. 点击 "Add New Project"
4. 导入 `student-portal` 仓库
5. 配置环境变量：
   - `DATABASE_URL` - Neon 数据库连接字符串
   - `NEXTAUTH_URL` - `https://your-project.vercel.app`
   - `NEXTAUTH_SECRET` - 随机生成一个密钥（可用 `openssl rand -base64 32`）
6. 点击 Deploy

### 步骤 4: 创建管理员

部署完成后，在 Vercel 设置中打开 "Deployments" → 点击最新部署 → "Redeploy"

然后在 Vercel 控制台使用 "Shell" 运行：
```bash
npx tsx scripts/create-admin.ts
```

## 📁 功能特性

### 学生端
- ✅ 用户名 + 密码登录
- ✅ 上传/下载/删除文件
- ✅ 文件隔离（只能查看自己的文件）
- ✅ 单文件最大 50MB

### 管理后台
- ✅ 创建学生账号
- ✅ 重置学生密码
- ✅ 查看用户列表和文件统计
- ✅ 删除学生账号

## 🔐 安全特性

- 密码 bcrypt 加密存储
- NextAuth.js 会话管理
- 文件访问权限隔离
- 管理员角色控制

## 📦 技术栈

- **框架**: Next.js 14 (App Router)
- **语言**: TypeScript
- **认证**: NextAuth.js + bcrypt
- **数据库**: PostgreSQL (Neon)
- **ORM**: Prisma
- **样式**: 内联 CSS
- **部署**: Vercel

## 📝 使用说明

1. 管理员登录 `http://localhost:3000/admin`
2. 创建学生账号（用户名、姓名、密码）
3. 学生使用用户名和密码登录
4. 学生上传/管理个人文件

## ⚠️ 注意事项

- 生产环境务必修改 `NEXTAUTH_SECRET`
- 定期备份数据库（Neon 自动备份）
- 文件存储当前为本地，可迁移到 Cloudflare R2
