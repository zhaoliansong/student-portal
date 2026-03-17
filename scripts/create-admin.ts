import { createUser, findUserByUsername } from '../src/lib/db'
import { prisma } from '../src/lib/prisma'

async function main() {
  console.log('🔧 创建管理员账号...')

  const username = 'admin'
  const name = '系统管理员'
  const password = 'admin123'

  const existing = await findUserByUsername(username)

  if (existing) {
    console.log('✅ 管理员账号已存在')
    console.log('   用户名：admin')
    console.log('   密码：admin123')
    console.log('   请登录管理后台：https://your-project.vercel.app/admin')
    return
  }

  await createUser({
    username,
    name,
    password,
    role: 'admin'
  })

  console.log('✅ 管理员账号创建成功！')
  console.log('   用户名：admin')
  console.log('   密码：admin123')
  console.log('   请登录管理后台')
  
  await prisma.$disconnect()
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
