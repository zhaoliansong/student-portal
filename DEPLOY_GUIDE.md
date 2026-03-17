# 🚀 部署上线完整指南

## 📋 部署前准备

### 需要注册的账号（全部免费）

1. **GitHub** - https://github.com (代码托管)
2. **Vercel** - https://vercel.com (应用托管)
3. **Neon** - https://neon.tech (PostgreSQL 数据库)

---

## 📝 详细步骤

### 第 1 步：注册 Neon 数据库（5 分钟）

1. 访问 https://neon.tech
2. 点击 "Sign Up"，使用 GitHub 登录
3. 点击 "Create a project"
4. 输入项目名称：`student-portal`
5. 点击 "Create project"
6. 复制数据库连接字符串（格式类似）：
   ```
   postgresql://username:password@host.neon.tech/dbname?sslmode=require
   ```

**保存这个连接字符串，后面要用！**

---

### 第 2 步：推送代码到 GitHub（5 分钟）

在项目根目录打开终端（PowerShell）：

```powershell
cd C:\Users\Administrator\.easyclaw\workspace\student-portal

# 初始化 git
git init

# 添加所有文件
git add .

# 提交
git commit -m "Initial commit"

# 创建 main 分支
git branch -M main

# 在 GitHub 创建新仓库（访问 https://github.com/new）
# 仓库名：student-portal
# 选择 Public 或 Private 都可以
# 不要勾选 "Add README"

# 然后执行（替换为你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/student-portal.git

# 推送
git push -u origin main
```

---

### 第 3 步：部署到 Vercel（5 分钟）

1. 访问 https://vercel.com
2. 点击 "Sign Up"，使用 GitHub 登录
3. 点击 "Add New Project"
4. 选择 "Import Git Repository"
5. 找到 `student-portal` 仓库，点击 "Import"
6. 配置环境变量（点击 "Environment Variables"）：
   
   | 变量名 | 值 |
   |--------|-----|
   | `DATABASE_URL` | 第 1 步复制的 Neon 连接字符串 |
   | `NEXTAUTH_URL` | `https://student-portal-xxx.vercel.app` (先留空，部署后查看) |
   | `NEXTAUTH_SECRET` | 运行命令生成：`openssl rand -base64 32` |

7. 点击 "Deploy"

**等待部署完成（约 2-3 分钟）**

---

### 第 4 步：获取 Vercel 域名

部署完成后，Vercel 会显示你的应用地址：
```
https://student-portal-xxx.vercel.app
```

**保存这个地址！**

---

### 第 5 步：配置 NEXTAUTH_URL

1. 在 Vercel 项目页面，点击 "Settings"
2. 点击 "Environment Variables"
3. 编辑 `NEXTAUTH_URL`，填入：`https://student-portal-xxx.vercel.app`
4. 点击 "Save"

---

### 第 6 步：重新部署

1. 在 Vercel 项目页面，点击 "Deployments"
2. 点击最新部署右侧的 "⋮"
3. 选择 "Redeploy"
4. 点击 "Redeploy" 确认

**等待重新部署完成**

---

### 第 7 步：创建管理员账号

**方法 A：使用 Vercel 命令行（推荐）**

```powershell
# 安装 Vercel CLI
npm install -g vercel

# 登录 Vercel
vercel login

# 进入项目目录
cd C:\Users\Administrator\.easyclaw\workspace\student-portal

# 拉取环境变量
vercel env pull

# 运行创建脚本
npx tsx scripts/create-admin.ts
```

**方法 B：在 Vercel 使用 Shell（备选）**

1. 访问 https://vercel.com/docs/deployments/shell
2. 在部署详情页面点击 "Shell"
3. 运行：`npx tsx scripts/create-admin.ts`

---

### 第 8 步：测试访问

访问管理后台：
```
https://student-portal-xxx.vercel.app/admin
```

使用管理员账号登录：
- **用户名**: `admin`
- **密码**: `admin123`

**测试创建学生账号、上传文件等功能**

---

## 🎉 完成！

现在你的学生文件管理系统已经上线了！

### 分享给学生

告诉学生访问：
```
https://student-portal-xxx.vercel.app/login
```

使用你创建的用户名和密码登录即可。

---

## 📊 免费额度说明

| 服务 | 免费额度 | 是否够用 |
|------|----------|----------|
| Vercel | 100GB 流量/月 | ✅ 200-300 学生够用 |
| Neon | 0.5GB 存储 | ✅ 够用 |
| 本地存储 | 取决于 Vercel | ⚠️ 建议迁移到 R2 |

---

## ⚠️ 重要提示

### 文件存储问题

当前版本使用 Vercel 临时存储，**重启后文件会丢失**！

**解决方案**：

#### 方案 A：临时使用（快速）
- 文件存储在 Vercel，重启会丢失
- 适合测试和演示

#### 方案 B：迁移到 Cloudflare R2（推荐）
- 免费 10GB 存储
- 永久保存文件
- 需要额外配置（告诉我，我帮你）

---

## 🔧 常见问题

### Q1: 部署失败怎么办？
查看 Vercel 的 "Deployments" → 点击失败部署 → 查看错误日志

### Q2: 数据库连接失败？
检查 `DATABASE_URL` 是否正确，确保包含 `?sslmode=require`

### Q3: 创建管理员失败？
确保已运行 `npm install` 和 `prisma generate`

### Q4: 文件上传失败？
Vercel 免费方案有 4.5MB 上传限制，大文件需要迁移到 R2

---

## 📞 需要帮助？

如果遇到问题，告诉我具体错误信息，我帮你解决！
