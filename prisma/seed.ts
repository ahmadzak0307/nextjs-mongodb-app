import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create a test user
  const hashedPassword = await bcrypt.hash('password123', 12)
  
  const user = await prisma.user.upsert({
    where: { email: 'test@example.com' },
    update: {},
    create: {
      email: 'test@example.com',
      username: 'testuser',
      password: hashedPassword,
      name: 'Test User',
      bio: 'This is a test user',
      verified: true,
    },
  })

  // Create a test post
  const post = await prisma.post.upsert({
    where: { slug: 'welcome-to-our-blog' },
    update: {},
    create: {
      title: 'Welcome to Our Blog',
      content: 'This is the first post on our new blog platform built with Next.js, TypeScript, Prisma, and PostgreSQL!',
      slug: 'welcome-to-our-blog',
      published: true,
      featured: true,
      authorId: user.id,
    },
  })

  // Create a test comment
  await prisma.comment.upsert({
    where: { id: 'test-comment-1' },
    update: {},
    create: {
      id: 'test-comment-1',
      content: 'Great first post! Looking forward to more content.',
      postId: post.id,
      authorId: user.id,
    },
  })

  console.log({ user, post })
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })